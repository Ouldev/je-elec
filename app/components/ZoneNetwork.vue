<script setup lang="ts">
import { business } from '~/data/business'

/**
 * Zone d'intervention façon schéma de réseau (pas à l'échelle) :
 * la Meuse sert de ligne principale de Fumay à Givet, les communes sont des
 * points de connexion, le "courant" part du siège à Fromelennes.
 */
type Side = 'left' | 'right' | 'top' | 'bottom' | 'topright'
interface Station { name: string, x: number, y: number, side: Side, main?: boolean, hq?: boolean }

const stations: Station[] = [
  { name: 'Fromelennes', x: 300, y: 70, side: 'top', main: true, hq: true },
  { name: 'Landrichamps', x: 398, y: 70, side: 'top' },
  { name: 'Givet', x: 210, y: 70, side: 'left', main: true },
  { name: 'Rancennes', x: 210, y: 130, side: 'topright' },
  { name: 'Foisches', x: 110, y: 130, side: 'left' },
  { name: 'Charnois', x: 310, y: 130, side: 'right' },
  { name: 'Chooz', x: 150, y: 195, side: 'left' },
  { name: 'Ham-sur-Meuse', x: 210, y: 260, side: 'right' },
  { name: 'Aubrives', x: 210, y: 315, side: 'right' },
  { name: 'Vireux-Wallerand', x: 210, y: 370, side: 'right' },
  { name: 'Vireux-Molhain', x: 120, y: 370, side: 'left' },
  { name: 'Montigny-sur-Meuse', x: 210, y: 430, side: 'right' },
  { name: 'Haybes', x: 210, y: 485, side: 'left' },
  { name: 'Hargnies', x: 320, y: 485, side: 'right' },
  { name: 'Fumay', x: 210, y: 540, side: 'right' },
]

// Ordre = sens de propagation du courant depuis le siège
const lines = [
  'M300 70 H210', // Fromelennes → Givet
  'M300 70 H398', // → Landrichamps
  'M210 70 V130 C210 160 150 160 150 195 C150 230 210 230 210 260 V540', // la Meuse jusqu'à Fumay
  'M210 130 H110', // → Foisches
  'M210 130 H310', // → Charnois
  'M210 370 H120', // → Vireux-Molhain
  'M210 485 H320', // → Hargnies
]

const label = (s: Station) => {
  if (s.side === 'top')
    return { x: s.x, y: s.y - 16, anchor: 'middle' }
  if (s.side === 'bottom')
    return { x: s.x, y: s.y + 26, anchor: 'middle' }
  if (s.side === 'topright')
    return { x: s.x + 12, y: s.y - 11, anchor: 'start' }
  if (s.side === 'left')
    return { x: s.x - 14, y: s.y + 4.5, anchor: 'end' }
  return { x: s.x + 14, y: s.y + 4.5, anchor: 'start' }
}

const root = ref<SVGSVGElement>()
useDrawOnScroll(root, { duration: 1.2, start: 'top 75%' })

const titleId = useId()
const descId = useId()
</script>

<template>
  <figure class="relative">
    <svg
      ref="root"
      viewBox="0 0 440 590"
      class="mx-auto block h-auto w-full max-w-[460px] overflow-visible"
      role="img"
      :aria-labelledby="`${titleId} ${descId}`"
    >
      <title :id="titleId">Schéma de la zone d'intervention de JE ELEC</title>
      <desc :id="descId">
        Communes desservies depuis Fromelennes : {{ business.areaServed.map(c => c.name).join(', ') }}.
      </desc>

      <!-- Méandre de la Meuse (repère visuel) -->
      <text x="232" y="214" class="fill-ink-300 font-mono text-[10px] tracking-[0.3em]" aria-hidden="true">MEUSE</text>
      <text x="210" y="580" text-anchor="middle" class="fill-ink-400 font-mono text-[10px]" aria-hidden="true">↓ vers Revin</text>
      <text x="210" y="22" text-anchor="middle" class="fill-ink-400 font-mono text-[10px]" aria-hidden="true">↑ Belgique</text>
      <path d="M210 30 V70" stroke="#d5d6d9" stroke-width="2" stroke-dasharray="3 5" fill="none" aria-hidden="true" />
      <path d="M210 540 V565" stroke="#d5d6d9" stroke-width="2" stroke-dasharray="3 5" fill="none" aria-hidden="true" />

      <!-- Réseau "hors tension" -->
      <g fill="none" stroke="#d5d6d9" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path v-for="(d, i) in lines" :key="i" :d="d" />
      </g>
      <!-- Courant -->
      <g fill="none" stroke="#f8b923" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path v-for="(d, i) in lines" :key="i" :d="d" data-draw />
      </g>

      <!-- Points de connexion -->
      <g v-for="s in stations" :key="s.name">
        <circle v-if="s.hq" data-node :cx="s.x" :cy="s.y" r="17" fill="#f8b923" fill-opacity="0.18" class="origin-center animate-ping [animation-duration:2.4s] motion-reduce:hidden" :style="{ transformOrigin: `${s.x}px ${s.y}px` }" />
        <rect
          v-if="s.hq"
          data-node
          :x="s.x - 10" :y="s.y - 10" width="20" height="20" rx="4"
          :transform="`rotate(45 ${s.x} ${s.y})`"
          fill="#f8b923" stroke="#121315" stroke-width="2.5"
        />
        <circle
          v-else
          data-node
          :cx="s.x" :cy="s.y" :r="s.main ? 9 : 7"
          fill="#ffffff" stroke="#121315" :stroke-width="s.main ? 3.5 : 2.5"
        />
        <text
          data-node
          :x="label(s).x" :y="label(s).y"
          :text-anchor="label(s).anchor"
          class="font-sans"
          :class="s.main ? 'fill-ink-900 text-[15px] font-bold' : 'fill-ink-600 text-[12.5px] font-medium'"
        >
          {{ s.name }}
        </text>
      </g>
      <text x="300" y="98" text-anchor="middle" class="fill-brand-600 font-mono text-[10px] font-bold tracking-wider" data-node>SIÈGE JE ELEC</text>
    </svg>
    <figcaption class="mt-3 text-center text-xs text-ink-500">
      Schéma de principe, non à l'échelle. Autres communes du nord des Ardennes sur demande.
    </figcaption>
  </figure>
</template>
