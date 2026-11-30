<script setup lang="ts">
import { business, telHref } from '~/data/business'
import { DIAG_MAX, diagnosticLevel, diagnosticQuestions as questions } from '~/data/diagnostic'
import { serviceBySlug } from '~/data/services'

const step = ref(0)
const answers = ref<Record<string, string>>({})
const done = ref(false)
const panel = ref<HTMLElement>()
const { trackCall } = useTracking()

const current = computed(() => questions[step.value]!)
const progress = computed(() => (done.value ? 1 : step.value / questions.length))

const score = computed(() => questions.reduce((sum, q) => {
  const i = answers.value[q.id]
  return sum + (i !== undefined ? q.options[Number(i)]!.risk : 0)
}, 0))
const level = computed(() => diagnosticLevel(score.value))
const risky = computed(() => questions.filter(q => {
  const i = answers.value[q.id]
  return i !== undefined && q.options[Number(i)]!.risk >= 2
}))

let timer: ReturnType<typeof setTimeout> | undefined
// Passage automatique uniquement au clic/tap : au clavier, les flèches
// parcourent les options et l'utilisateur valide avec « Suivant ».
let viaPointer = false
function choose(value: string) {
  answers.value[current.value.id] = value
  clearTimeout(timer)
  if (viaPointer)
    timer = setTimeout(next, 280)
  viaPointer = false
}

function next() {
  if (answers.value[current.value.id] === undefined)
    return
  if (step.value < questions.length - 1) {
    step.value++
  }
  else {
    done.value = true
    useTrackEvent('diagnostic_complete', { score: score.value, level: level.value.key })
  }
  nextTick(() => panel.value?.focus({ preventScroll: true }))
}

function prev() {
  if (done.value)
    done.value = false
  else if (step.value > 0)
    step.value--
}

function restart() {
  answers.value = {}
  step.value = 0
  done.value = false
}

const contactLink = computed(() => {
  const lines = questions.map((q) => {
    const i = answers.value[q.id]
    return `- ${q.question} ${i !== undefined ? q.options[Number(i)]!.label : '—'}`
  })
  return {
    path: '/',
    hash: '#contact',
    query: {
      service: 'Mise aux normes',
      message: `Bonjour, j'ai fait le diagnostic express sur le site (résultat : ${level.value.label}, ${score.value}/${DIAG_MAX}).\n\n${lines.join('\n')}\n\nJe souhaite un contrôle de mon installation.`,
    },
  }
})
</script>

<template>
  <div class="overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-xl shadow-ink-900/5">
    <!-- Progression façon barre de charge -->
    <div class="flex items-center gap-3 border-b border-ink-100 bg-ink-50 px-5 py-3 sm:px-8">
      <span class="font-mono text-xs text-ink-500">{{ done ? 'RÉSULTAT' : `${String(step + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}` }}</span>
      <div class="h-2 flex-1 overflow-hidden rounded-full bg-ink-200" role="progressbar" :aria-valuenow="Math.round(progress * 100)" aria-valuemin="0" aria-valuemax="100" aria-label="Progression du diagnostic">
        <div class="h-full rounded-full bg-brand-400 transition-[width] duration-500 ease-out" :style="{ width: `${progress * 100}%` }" />
      </div>
    </div>

    <div ref="panel" tabindex="-1" class="p-5 outline-none sm:p-8" aria-live="polite">
      <Transition mode="out-in" enter-active-class="transition duration-300 ease-out" enter-from-class="translate-x-6 opacity-0" leave-active-class="transition duration-150 ease-in" leave-to-class="-translate-x-6 opacity-0">
        <!-- Question -->
        <div v-if="!done" :key="current.id">
          <DiamondIcon :icon="current.icon" tone="brand" size="lg" class="-ml-2" />
          <h2 :id="`q-${current.id}`" class="mt-4 text-xl font-bold sm:text-2xl">
            {{ current.question }}
          </h2>
          <p class="mt-2 text-sm text-ink-500">
            {{ current.help }}
          </p>

          <RadioGroupRoot
            :model-value="answers[current.id]"
            class="mt-6 grid gap-2.5 sm:grid-cols-2"
            :aria-labelledby="`q-${current.id}`"
            @pointerdown="viaPointer = true"
            @update:model-value="v => choose(String(v))"
          >
            <RadioGroupItem
              v-for="(opt, i) in current.options"
              :key="opt.label"
              :value="String(i)"
              class="group flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-ink-200 px-4 py-3 text-left text-sm font-medium text-ink-800 transition-colors hover:border-brand-400 hover:bg-brand-50 data-[state=checked]:border-brand-500 data-[state=checked]:bg-brand-50"
            >
              <span class="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-ink-300 group-data-[state=checked]:border-brand-500">
                <RadioGroupIndicator class="size-2.5 rounded-full bg-brand-500" />
              </span>
              {{ opt.label }}
            </RadioGroupItem>
          </RadioGroupRoot>

          <div class="mt-6 flex items-center justify-between">
            <button type="button" class="text-sm font-medium text-ink-500 hover:text-ink-900 disabled:invisible" :disabled="step === 0" @click="prev">
              ← Précédent
            </button>
            <button type="button" class="btn btn-dark !py-2.5" :disabled="answers[current.id] === undefined" :class="{ 'opacity-40': answers[current.id] === undefined }" @click="next">
              {{ step === questions.length - 1 ? 'Voir le résultat' : 'Suivant' }}
            </button>
          </div>
        </div>

        <!-- Résultat -->
        <div v-else key="result">
          <div class="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
            <RiskGauge :value="score / DIAG_MAX" :color="level.color" class="mx-auto" />
            <div>
              <p class="font-mono text-xs tracking-wider text-ink-500">
                SCORE {{ score }} / {{ DIAG_MAX }}
              </p>
              <h2 class="mt-1 text-2xl font-bold" :style="{ color: level.color }">
                {{ level.label }}
              </h2>
              <p class="mt-2 text-ink-600">
                {{ level.text }}
              </p>
            </div>
          </div>

          <div v-if="risky.length" class="mt-8">
            <h3 class="font-display text-lg font-semibold">
              Les points à traiter
            </h3>
            <ul class="mt-4 space-y-3">
              <li v-for="q in risky" :key="q.id" class="flex gap-3 rounded-xl bg-ink-50 p-4">
                <DiamondIcon :icon="q.icon" tone="outline" size="sm" />
                <div class="text-sm">
                  <p class="text-ink-700">
                    {{ q.advice }}
                  </p>
                  <NuxtLink :to="`/services/${q.service}`" class="mt-1.5 inline-flex items-center gap-1 font-semibold text-brand-700 hover:text-brand-800">
                    {{ serviceBySlug(q.service)?.name }} <Icon name="lucide:arrow-right" class="size-3.5" />
                  </NuxtLink>
                </div>
              </li>
            </ul>
          </div>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <NuxtLink :to="contactLink" class="btn btn-primary">
              Demander un contrôle (devis gratuit)
            </NuxtLink>
            <a :href="telHref" class="btn btn-dark" @click="trackCall('diagnostic')">
              <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
            </a>
          </div>
          <div class="mt-6 flex items-center justify-between text-sm">
            <button type="button" class="font-medium text-ink-500 hover:text-ink-900" @click="prev">
              ← Modifier ma dernière réponse
            </button>
            <button type="button" class="font-medium text-ink-500 hover:text-ink-900" @click="restart">
              Recommencer
            </button>
          </div>
          <p class="mt-6 text-xs text-ink-400">
            Ce diagnostic est indicatif et ne remplace pas un contrôle sur place par un professionnel. Aucune donnée n'est enregistrée.
          </p>
        </div>
      </Transition>
    </div>
  </div>
</template>
