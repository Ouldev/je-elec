<script setup lang="ts">
import type { Service } from '~/data/services'
import { services } from '~/data/services'

/**
 * Les services présentés comme un vrai tableau électrique, manipulable :
 * - le corps du disjoncteur est un bouton ON/OFF (clac + vibration)
 * - l'étiquette est un vrai lien vers la prestation (SEO / clavier)
 * - l'interrupteur différentiel coupe sa rangée, le bouton « T » le fait déclencher
 * - l'afficheur décrit le circuit manipulé et propose le lien vers la prestation
 */
const rows = [services.slice(0, 6), services.slice(6)]
const indexOf = (s: Service) => services.findIndex(x => x.slug === s.slug)
const rowOf = (s: Service) => (indexOf(s) < rows[0]!.length ? 0 : 1)
const circuit = (s: Service) => `C${String(indexOf(s) + 1).padStart(2, '0')}`

// SSR / sans JS : tout est enclenché.
const levers = ref<boolean[]>(services.map(() => true))
const mains = ref([true, true])
const tripped = ref<number | null>(null) // rangée qui vient de déclencher (animation)
const active = ref<Service | null>(null)
const root = ref<HTMLElement>()

const live = (s: Service) => mains.value[rowOf(s)]! && levers.value[indexOf(s)]!
const activeState = computed(() => {
  if (!active.value)
    return null
  if (!mains.value[rowOf(active.value)])
    return 'main-off'
  return levers.value[indexOf(active.value)] ? 'on' : 'off'
})

function toggle(s: Service) {
  const i = indexOf(s)
  levers.value[i] = !levers.value[i]
  active.value = s
  clack(levers.value[i]!)
  useTrackEvent('panel_toggle', { circuit: circuit(s), state: levers.value[i] ? 'on' : 'off' })
}

function toggleMain(r: number) {
  mains.value[r] = !mains.value[r]
  clack(mains.value[r]!)
}

function test(r: number) {
  if (!mains.value[r])
    return
  mains.value[r] = false
  tripped.value = r
  clack(false)
  setTimeout(() => { tripped.value = null }, 500)
}

// Tactile : pas de « mouseleave » → on désélectionne en touchant ailleurs que sur le tableau
function onOutside(e: PointerEvent) {
  if (root.value && !root.value.contains(e.target as Node))
    active.value = null
}
onMounted(() => document.addEventListener('pointerdown', onOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onOutside))

// --- Mise sous tension à l'apparition ------------------------------------------
onMounted(() => {
  if (!root.value || prefersReducedMotion())
    return
  levers.value = services.map(() => false)
  mains.value = [false, false]
  const io = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting)
      return
    io.disconnect()
    mains.value = [true, true]
    services.forEach((_, i) => setTimeout(() => { levers.value[i] = true }, 350 + i * 90))
  }, { threshold: 0.15 })
  io.observe(root.value)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <div ref="root" class="rounded-[28px] bg-ink-100 p-2.5 shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:p-3">
    <div class="rounded-[22px] bg-white p-3 sm:p-6">
      <!-- Afficheur. contain: inline-size → son texte n'influence jamais la largeur du tableau -->
      <div class="relative overflow-hidden rounded-xl bg-ink-950 px-4 py-3.5 [contain:inline-size] sm:px-5">
        <div class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_3px)]" aria-hidden="true" />
        <div class="relative flex h-[5.5rem] flex-col justify-center overflow-hidden" aria-live="polite">
          <template v-if="active && activeState === 'on'">
            <p class="truncate font-mono text-base text-brand-400">
              {{ circuit(active) }} · {{ active.name.toUpperCase() }}
            </p>
            <p class="mt-1 line-clamp-1 text-sm text-ink-300">
              {{ active.excerpt }}
            </p>
            <NuxtLink :to="`/services/${active.slug}`" class="mt-1.5 inline-flex w-fit items-center gap-1 text-sm font-semibold text-white hover:text-brand-400">
              Voir la prestation <Icon name="lucide:arrow-right" class="size-4" />
            </NuxtLink>
          </template>
          <template v-else-if="active && activeState === 'off'">
            <p class="truncate font-mono text-base text-ink-400">
              {{ circuit(active) }} · CIRCUIT COUPÉ
            </p>
            <p class="mt-1 text-sm text-ink-400">
              Réenclenchez le disjoncteur pour remettre « {{ active.name }} » sous tension.
            </p>
          </template>
          <template v-else-if="active && activeState === 'main-off'">
            <p class="truncate font-mono text-base text-red-400">
              ID 30 mA DÉCLENCHÉ
            </p>
            <p class="mt-1 text-sm text-ink-300">
              Toute la rangée est coupée : remontez la manette de l'interrupteur différentiel.
            </p>
          </template>
          <template v-else>
            <p class="font-mono text-base text-brand-400">
              <span class="mr-2 inline-block size-2 animate-pulse rounded-full bg-green-400 align-middle" />{{ services.length }} CIRCUITS · RÉSERVE 20 %
            </p>
            <p class="mt-1 text-sm text-ink-300">
              Basculez un disjoncteur, ou touchez son étiquette pour ouvrir la prestation.
            </p>
          </template>
        </div>
      </div>

      <!-- Rangées -->
      <div v-for="(row, r) in rows" :key="r" class="relative mt-5 sm:mt-7">
        <!-- Rail DIN -->
        <span class="absolute inset-x-0 top-[64%] hidden h-4 -translate-y-1/2 rounded-sm bg-gradient-to-b from-ink-200 via-ink-300 to-ink-200 lg:block" aria-hidden="true" />

        <ul class="relative grid grid-cols-3 gap-2 sm:grid-cols-4 lg:flex lg:items-end lg:gap-1">
          <!-- Interrupteur différentiel : coupe toute la rangée -->
          <li class="hidden lg:block">
            <span class="mb-1.5 flex h-11 items-center justify-center rounded bg-ink-50 px-1 text-center font-mono text-xs text-ink-500 ring-1 ring-ink-200">ID 30 mA</span>
            <!-- Manette à gauche, indications à droite -->
            <div
              class="relative flex h-[150px] w-[128px] items-center gap-2.5 rounded-md bg-gradient-to-b from-white to-ink-100 px-2.5 py-2.5 ring-1 ring-ink-200 transition-opacity duration-300"
              :class="{ 'animate-[shake_0.4s_ease-in-out]': tripped === r }"
            >
              <span class="veil" :class="{ 'is-on': active }" aria-hidden="true" />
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

          <li
            v-for="s in row"
            :key="s.slug"
            class="relative transition-transform duration-300 lg:w-[92px]"
            :class="active?.slug === s.slug ? 'z-10 lg:-translate-y-1.5' : ''"
          >
            <!-- Voile opaque (pas d'opacity : le rail DIN se verrait au travers) -->
            <span class="veil" :class="{ 'is-on': active && active.slug !== s.slug }" aria-hidden="true" />
            <!-- Étiquette = lien vers la prestation -->
            <NuxtLink
              :to="`/services/${s.slug}`"
              class="mb-1.5 flex h-11 flex-col items-center justify-center rounded px-1 text-center ring-1 transition-colors"
              :class="active?.slug === s.slug ? 'bg-brand-400 ring-brand-500' : 'bg-ink-50 ring-ink-200 hover:bg-brand-50 hover:ring-brand-400'"
              @mouseenter="active = s"
              @focus="active = s"
            >
              <span class="font-mono text-[11px] leading-none" :class="active?.slug === s.slug ? 'text-ink-800' : 'text-ink-500'">{{ circuit(s) }}</span>
              <span class="mt-0.5 w-full truncate text-[13px] leading-tight font-semibold text-ink-900">{{ s.short }}</span>
              <span class="sr-only"> – {{ s.name }}</span>
            </NuxtLink>
            <!-- Corps = interrupteur ON / OFF : manette à gauche, indications à droite -->
            <button
              type="button"
              class="group relative flex h-[150px] w-full cursor-pointer items-center gap-2 rounded-md px-2 py-2.5 transition-[box-shadow,background-color] duration-300 active:scale-[0.97]"
              :class="active?.slug === s.slug
                ? 'bg-gradient-to-b from-brand-50 to-white ring-2 ring-brand-400 shadow-[0_0_32px_rgba(248,185,35,0.55)]'
                : 'bg-gradient-to-b from-white to-ink-100 ring-1 ring-ink-200 hover:shadow-lg'"
              :aria-pressed="levers[indexOf(s)]"
              :aria-label="`${s.name} : ${levers[indexOf(s)] ? 'enclenché' : 'coupé'}. Basculer le disjoncteur.`"
              @mouseenter="active = s"
              @focus="active = s"
              @click="toggle(s)"
            >
              <span class="lever-slot h-[6.5rem] w-8 shrink-0" :class="{ 'is-live': live(s) }" aria-hidden="true">
                <span class="lever-handle" :class="{ 'is-off': !levers[indexOf(s)] }" />
              </span>
              <span class="flex h-full flex-1 flex-col items-center justify-between" aria-hidden="true">
                <Icon :name="s.icon" class="size-5 transition-colors" :class="active?.slug === s.slug ? 'text-brand-600' : 'text-ink-500'" />
                <span class="size-2.5 rounded-full transition-all duration-300" :class="live(s) ? 'bg-brand-400 shadow-[0_0_10px_rgba(248,185,35,0.95)]' : 'bg-ink-300'" />
                <span class="font-mono text-[11px] font-bold" :class="levers[indexOf(s)] ? 'text-ink-800' : 'text-ink-400'">
                  {{ levers[indexOf(s)] ? 'ON' : 'OFF' }}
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
/* Mise en avant du circuit sélectionné : les autres modules passent sous un voile */
.veil {
  position: absolute;
  inset: -1px;
  z-index: 5;
  border-radius: 0.375rem;
  background: rgb(255 255 255 / 0.62);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
}
.veil.is-on {
  opacity: 1;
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
.group:hover .lever-handle,
.lever-slot:hover .lever-handle {
  background: #2a2b2f;
}
</style>
