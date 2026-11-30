<script setup lang="ts">
import type { NuxtError } from '#app'
import { business, telHref } from '~/data/business'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: is404.value ? 'Page introuvable' : 'Erreur', robots: 'noindex' })

/**
 * 404 "disjoncteur déclenché" : remonter la manette (glisser ou clic / clavier)
 * rétablit le courant et ramène à l'accueil.
 */
const SLOT = 120 // course de la manette en px
const offset = ref(SLOT) // 0 = enclenché (haut), SLOT = déclenché (bas)
const dragging = ref(false)
const restored = ref(false)
let startY = 0
let startOffset = 0

function rearm() {
  if (restored.value)
    return
  offset.value = 0
  restored.value = true
  setTimeout(() => clearError({ redirect: '/' }), prefersReducedMotion() ? 200 : 1100)
}

function onDown(e: PointerEvent) {
  if (restored.value)
    return
  dragging.value = true
  startY = e.clientY
  startOffset = offset.value
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}
function onMove(e: PointerEvent) {
  if (!dragging.value)
    return
  offset.value = Math.min(SLOT, Math.max(0, startOffset + e.clientY - startY))
}
function onUp() {
  if (!dragging.value)
    return
  dragging.value = false
  // un simple clic (sans déplacement) réarme aussi
  if (offset.value < SLOT * 0.5 || Math.abs(offset.value - startOffset) < 4)
    rearm()
  else
    offset.value = SLOT
}
</script>

<template>
  <NuxtLayout>
    <section class="relative isolate overflow-hidden bg-ink-950 text-white">
      <!-- Lumière qui revient -->
      <div
        class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_35%,rgba(248,185,35,0.35),transparent_60%)] transition-opacity duration-700"
        :class="restored ? 'opacity-100' : 'opacity-0'"
        aria-hidden="true"
      />
      <div class="bg-blueprint pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />

      <div class="container-site grid min-h-[70vh] items-center gap-12 py-16 lg:grid-cols-2">
        <div class="order-2 text-center lg:order-1 lg:text-left">
          <p class="font-mono text-sm tracking-[0.3em] text-brand-400">
            ERREUR {{ error.statusCode }}
          </p>
          <h1 class="mt-4 text-3xl font-bold !text-white sm:text-4xl">
            <template v-if="restored">
              Courant rétabli ! Retour à l'accueil…
            </template>
            <template v-else-if="is404">
              Court-circuit : cette page n'existe pas
            </template>
            <template v-else>
              Une erreur a fait disjoncter le site
            </template>
          </h1>
          <p class="mt-4 max-w-md text-ink-300 max-lg:mx-auto">
            Remontez la manette du disjoncteur pour rétablir le courant, ou appelez directement JE ELEC au {{ business.phone.display }}.
          </p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row max-lg:justify-center">
            <button type="button" class="btn btn-primary" @click="clearError({ redirect: '/' })">
              Retour à l'accueil
            </button>
            <a :href="telHref" class="btn btn-ghost">
              <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
            </a>
          </div>
        </div>

        <!-- Disjoncteur -->
        <div class="order-1 flex justify-center lg:order-2">
          <div class="relative w-[190px] rounded-2xl bg-gradient-to-b from-white to-ink-100 p-5 shadow-2xl ring-1 ring-ink-200 transition-shadow duration-700" :class="{ 'shadow-[0_0_80px_rgba(248,185,35,0.45)]': restored }">
            <div class="flex items-center justify-between font-mono text-xs text-ink-500">
              <span>JE ELEC</span>
              <span>C{{ error.statusCode }}</span>
            </div>
            <div class="mt-3 flex items-center justify-center gap-2 rounded-md bg-ink-900 py-1.5 font-mono text-[11px] font-bold tracking-wider" :class="restored ? 'text-green-400' : 'text-red-400'">
              <span class="size-2 rounded-full" :class="restored ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'animate-pulse bg-red-500 shadow-[0_0_8px_#ef4444]'" />
              {{ restored ? 'ON' : 'DÉCLENCHÉ' }}
            </div>

            <!-- Fente + manette -->
            <div class="relative mx-auto mt-5 w-16 rounded-lg bg-gradient-to-b from-ink-800 to-ink-700 p-1.5 shadow-[inset_0_3px_6px_rgba(0,0,0,0.5)]" :style="{ height: `${SLOT + 72}px` }">
              <span class="absolute top-2 left-1/2 -translate-x-1/2 font-mono text-[10px] text-ink-400">I</span>
              <span class="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] text-ink-400">O</span>
              <button
                type="button"
                class="absolute inset-x-1.5 top-1.5 h-[60px] cursor-grab touch-none rounded-md bg-ink-950 shadow-[inset_0_2px_0_#55575c,0_2px_6px_rgba(0,0,0,0.6)] outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 active:cursor-grabbing"
                :class="dragging ? '' : 'transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]'"
                :style="{ transform: `translateY(${offset}px)` }"
                :aria-label="restored ? 'Disjoncteur réarmé' : 'Réarmer le disjoncteur et revenir à l\'accueil'"
                :aria-pressed="restored"
                @pointerdown="onDown"
                @pointermove="onMove"
                @pointerup="onUp"
                @pointercancel="onUp"
                @keydown.enter.prevent="rearm"
                @keydown.space.prevent="rearm"
                @keydown.up.prevent="rearm"
              >
                <span class="mx-auto mt-2 block h-1 w-8 rounded-full bg-white/15" />
                <span class="mx-auto mt-1 block h-1 w-8 rounded-full bg-white/15" />
              </button>
            </div>
            <p class="mt-4 text-center font-mono text-[11px] text-ink-500">
              {{ restored ? 'Bonne navigation !' : '↑ remontez la manette' }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
