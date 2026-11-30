<script setup lang="ts">
import type { Service } from '~/data/services'
import { services } from '~/data/services'

/**
 * Les services présentés comme un tableau électrique « sélecteur » :
 * - un clic n'importe où sur un disjoncteur l'enclenche (et coupe le précédent) :
 *   un seul circuit sous tension à la fois
 * - la « fiche circuit » sous le tableau présente la prestation avec de vrais boutons
 *   (Découvrir / Devis) → l'action de navigation est explicite
 * - l'interrupteur différentiel coupe sa rangée, le bouton « T » le fait déclencher
 * Les liens SEO vers les 11 prestations restent dans le footer et la fiche.
 */
const rows = [services.slice(0, 6), services.slice(6)]
const indexOf = (s: Service) => services.findIndex(x => x.slug === s.slug)
const rowOf = (s: Service) => (indexOf(s) < rows[0]!.length ? 0 : 1)
const circuit = (s: Service) => `C${String(indexOf(s) + 1).padStart(2, '0')}`

// Dépannage enclenché par défaut → la fiche est remplie dès le rendu serveur
const selected = ref<Service | null>(services[0]!)
const mains = ref([true, true])
const tripped = ref<number | null>(null)
const touched = ref(false) // l'utilisateur a-t-il déjà manipulé le tableau ?
const root = ref<HTMLElement>()
const card = ref<HTMLElement>()

const isOn = (s: Service) => selected.value?.slug === s.slug
const live = (s: Service) => isOn(s) && mains.value[rowOf(s)]!
const state = computed(() => {
  if (!selected.value)
    return 'none'
  return mains.value[rowOf(selected.value)] ? 'on' : 'main-off'
})
// Indice : la manette suivante pulse tant que personne n'a touché au tableau
const hint = computed(() => (touched.value ? null : services[1]!.slug))

function select(s: Service) {
  touched.value = true
  const on = !isOn(s)
  selected.value = on ? s : null
  clack(on)
  useTrackEvent('panel_select', { circuit: circuit(s), state: on ? 'on' : 'off' })
  // Mobile : la fiche est sous le tableau → on la ramène dans l'écran
  if (on) {
    nextTick(() => {
      const r = card.value?.getBoundingClientRect()
      if (r && (r.bottom > window.innerHeight || r.top < 0))
        card.value?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' })
    })
  }
}

function toggleMain(r: number) {
  touched.value = true
  mains.value[r] = !mains.value[r]
  clack(mains.value[r]!)
}

function test(r: number) {
  touched.value = true
  if (!mains.value[r])
    return
  mains.value[r] = false
  tripped.value = r
  clack(false)
  setTimeout(() => { tripped.value = null }, 500)
}
</script>

<template>
  <div ref="root" class="rounded-[28px] bg-ink-100 p-2.5 shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:p-3">
    <!-- xl : disjoncteurs à gauche, fiche circuit à droite. En dessous : fiche sous le tableau. -->
    <div class="rounded-[22px] bg-white p-3 sm:p-6 xl:grid xl:grid-cols-[auto_280px] xl:gap-6">
      <div class="min-w-0">
      <!-- Afficheur d'état (une ligne). contain: inline-size → n'influence jamais la largeur du tableau -->
      <div class="relative flex h-12 items-center overflow-hidden rounded-xl bg-ink-950 px-4 [contain:inline-size] sm:px-5" aria-live="polite">
        <div class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_3px)]" aria-hidden="true" />
        <p class="relative flex min-w-0 items-center gap-2 font-mono text-sm sm:text-base">
          <span
            class="inline-block size-2 shrink-0 rounded-full"
            :class="state === 'on' ? 'animate-pulse bg-green-400' : state === 'main-off' ? 'bg-red-500' : 'bg-ink-500'"
          />
          <span v-if="state === 'on'" class="truncate text-brand-400">{{ circuit(selected!) }} · {{ selected!.short.toUpperCase() }} · SOUS TENSION</span>
          <span v-else-if="state === 'main-off'" class="truncate text-red-400">ID 30 mA DÉCLENCHÉ</span>
          <span v-else class="truncate text-ink-300">CHOISISSEZ UN CIRCUIT ↓</span>
        </p>
      </div>

      <!-- Rangées -->
      <div v-for="(row, r) in rows" :key="r" class="relative mt-5 sm:mt-7">
        <!-- Rail DIN -->
        <span class="absolute inset-x-0 top-[64%] hidden h-4 -translate-y-1/2 rounded-sm bg-gradient-to-b from-ink-200 via-ink-300 to-ink-200 lg:block" aria-hidden="true" />

        <ul class="relative grid grid-cols-3 gap-2 sm:grid-cols-4 lg:flex lg:items-end lg:gap-1">
          <!-- Interrupteur différentiel : coupe toute la rangée -->
          <li class="hidden lg:block">
            <span class="mb-1.5 flex h-11 items-center justify-center rounded bg-ink-50 px-1 text-center font-mono text-xs text-ink-500 ring-1 ring-ink-200">ID 30 mA</span>
            <div
              class="relative flex h-[150px] w-[128px] items-center gap-2.5 rounded-md bg-gradient-to-b from-white to-ink-100 px-2.5 py-2.5 ring-1 ring-ink-200"
              :class="{ 'animate-[shake_0.4s_ease-in-out]': tripped === r }"
            >
              <button
                type="button"
                class="lever-slot h-[6.5rem] w-10 shrink-0 cursor-pointer"
                :aria-pressed="mains[r]"
                :aria-label="`Interrupteur différentiel rangée ${r + 1} : ${mains[r] ? 'enclenché' : 'coupé'}`"
                @click="toggleMain(r)"
              >
                <span class="lever-handle" :class="{ 'is-off': !mains[r] }" />
              </button>
              <span class="flex h-full flex-1 flex-col items-center justify-between font-mono text-xs text-ink-500">
                <span>40A</span>
                <button
                  type="button"
                  class="rounded-sm bg-brand-400 px-2 py-0.5 text-xs font-bold text-ink-950 shadow-[0_2px_0_#b15809] transition-transform active:translate-y-0.5 active:shadow-none"
                  :aria-label="`Tester l'interrupteur différentiel de la rangée ${r + 1}`"
                  @click="test(r)"
                >
                  T
                </button>
                <span class="text-center font-display text-[11px] leading-tight font-bold text-ink-700">JE<br><span class="text-brand-500">ELEC</span></span>
              </span>
            </div>
          </li>

          <!-- Disjoncteurs = sélecteurs de prestation (tout le module est cliquable) -->
          <li v-for="s in row" :key="s.slug" class="lg:w-[92px]">
            <button
              type="button"
              class="group block w-full cursor-pointer text-left outline-none"
              :aria-pressed="isOn(s)"
              :aria-label="`${s.name} : ${isOn(s) ? 'affiché ci-dessous' : 'afficher la prestation'}`"
              @click="select(s)"
            >
              <!-- Porte-étiquette -->
              <span
                class="mb-1.5 flex h-11 flex-col items-center justify-center rounded px-1 text-center ring-1 transition-colors duration-300"
                :class="isOn(s) ? 'bg-brand-400 ring-brand-500' : 'bg-ink-50 ring-ink-200 group-hover:bg-brand-50 group-hover:ring-brand-400'"
              >
                <span class="font-mono text-[11px] leading-none" :class="isOn(s) ? 'text-ink-800' : 'text-ink-500'">{{ circuit(s) }}</span>
                <span class="mt-0.5 w-full truncate text-[13px] leading-tight font-semibold text-ink-900">{{ s.short }}</span>
              </span>
              <!-- Corps : manette à gauche, indications à droite -->
              <span
                class="relative flex h-[150px] items-center gap-2 rounded-md px-2 py-2.5 transition-[box-shadow,background-color,transform] duration-300 group-active:scale-[0.97] group-focus-visible:ring-2 group-focus-visible:ring-brand-500"
                :class="isOn(s)
                  ? 'bg-gradient-to-b from-brand-50 to-white ring-2 ring-brand-400 shadow-[0_0_28px_rgba(248,185,35,0.5)]'
                  : 'bg-gradient-to-b from-white to-ink-100 ring-1 ring-ink-200 group-hover:shadow-lg group-hover:ring-brand-400'"
              >
                <span class="lever-slot h-[6.5rem] w-8 shrink-0" :class="{ 'is-live': live(s) }">
                  <span class="lever-handle" :class="{ 'is-off': !isOn(s), 'is-hint': hint === s.slug }" />
                </span>
                <span class="flex h-full flex-1 flex-col items-center justify-between">
                  <Icon :name="s.icon" class="size-5 transition-colors" :class="isOn(s) ? 'text-brand-600' : 'text-ink-500 group-hover:text-brand-600'" />
                  <span class="size-2.5 rounded-full transition-all duration-300" :class="live(s) ? 'bg-brand-400 shadow-[0_0_10px_rgba(248,185,35,0.95)]' : 'bg-ink-300'" />
                  <span class="font-mono text-[11px] font-bold" :class="isOn(s) ? 'text-ink-800' : 'text-ink-400'">
                    {{ isOn(s) ? 'ON' : 'OFF' }}
                  </span>
                </span>
              </span>
            </button>
          </li>

          <!-- Réserve (NF C 15-100) -->
          <li v-if="r === rows.length - 1" class="lg:w-[92px]" aria-hidden="true">
            <span class="mb-1.5 flex h-11 items-center justify-center rounded border border-dashed border-ink-300 px-1 text-xs text-ink-400">Réserve</span>
            <span class="block h-[150px] rounded-md border border-dashed border-ink-300 bg-ink-50" />
          </li>
        </ul>
      </div>

      </div>

      <!-- Fiche circuit : la prestation sélectionnée, avec des boutons explicites -->
      <!-- contain: inline-size → la fiche s'adapte à la largeur du tableau, sans l'élargir -->
      <div ref="card" class="mt-6 scroll-mb-24 [contain:inline-size] sm:mt-8 xl:mt-0 xl:flex xl:flex-col">
        <!-- Pas de <Transition> (elle attendrait la sortie de l'ancienne fiche) : la nouvelle fiche
             est montée dès le clic (clé) avec un fondu calé sur la bascule de la manette. -->
          <div
            v-if="selected"
            :key="selected.slug"
            class="relative animate-[fade-in_220ms_ease-out] overflow-hidden rounded-2xl bg-ink-950 p-5 text-white sm:p-6 xl:flex-1"
            :class="{ 'opacity-60 grayscale': state === 'main-off' }"
          >
            <div class="bg-blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div class="relative grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center xl:h-full xl:grid-cols-1 xl:content-between xl:items-start">
              <DiamondIcon :icon="selected.icon" tone="brand" size="lg" class="-ml-2 hidden md:inline-flex" />
              <div class="min-w-0">
                <p class="font-mono text-xs tracking-wider text-brand-400">
                  {{ circuit(selected) }} · {{ state === 'main-off' ? 'RANGÉE COUPÉE' : 'SOUS TENSION' }}
                </p>
                <h3 class="mt-1 text-xl font-bold !text-white sm:text-2xl">
                  {{ selected.name }}
                </h3>
                <p class="mt-1.5 text-sm leading-relaxed text-ink-300">
                  {{ selected.excerpt }}
                </p>
                <ul class="mt-3 flex flex-wrap gap-1.5">
                  <li v-for="h in selected.highlights" :key="h" class="rounded-full bg-white/5 px-2.5 py-1 text-xs text-ink-200 ring-1 ring-white/10">
                    {{ h }}
                  </li>
                </ul>
              </div>
              <div class="flex flex-col gap-2 sm:flex-row md:flex-col">
                <NuxtLink :to="`/services/${selected.slug}`" class="btn btn-primary whitespace-nowrap">
                  Voir la prestation <Icon name="lucide:arrow-right" class="size-4" />
                </NuxtLink>
                <NuxtLink :to="{ path: '/', hash: '#contact', query: { service: selected.name } }" class="btn btn-ghost whitespace-nowrap">
                  Devis gratuit
                </NuxtLink>
              </div>
            </div>
          </div>
          <div v-else class="flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-ink-200 p-6 text-center text-ink-500 xl:flex-1 xl:flex-col">
            <Icon name="lucide:mouse-pointer-click" class="size-5 shrink-0 text-brand-500" />
            Enclenchez un disjoncteur pour afficher la prestation.
          </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lever-slot {
  position: relative;
  /* flex-start : un <button> centre son contenu par défaut, ce qui décalerait la manette */
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  border-radius: 0.45rem;
  background: linear-gradient(to bottom, #2a2b2f, #3f4145);
  box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.45);
  padding: 3px;
}
/* Circuit sous tension : liseré jaune autour de la fente */
.lever-slot.is-live {
  box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.45), 0 0 0 2px rgb(248 185 35 / 0.6), 0 0 10px rgb(248 185 35 / 0.35);
}
.lever-handle {
  display: block;
  flex: none;
  height: 50%;
  border-radius: 0.35rem;
  background: #1c1d20;
  box-shadow: 0 2px 0 #55575c inset, 0 1px 2px rgb(0 0 0 / 0.5);
  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s;
}
.lever-handle.is-off {
  transform: translateY(100%);
}
/* Indice tant que personne n'a touché au tableau : la manette « appelle » le clic */
.lever-handle.is-off.is-hint {
  animation: hint 1.6s ease-in-out infinite;
  background: #3f4145;
}
@keyframes hint {
  0%, 60%, 100% { transform: translateY(100%); }
  75% { transform: translateY(70%); }
  85% { transform: translateY(92%); }
}
@media (prefers-reduced-motion: reduce) {
  .lever-handle.is-off.is-hint { animation: none; }
}
/* Affordance : au survol, la manette OFF « frémit » vers le haut */
.group:hover .lever-handle.is-off {
  transform: translateY(85%);
  background: #2a2b2f;
}
</style>
