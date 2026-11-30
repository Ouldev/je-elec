<script setup lang="ts">
/**
 * Schéma unifilaire interactif :
 * 230 V → disjoncteur → interrupteur → lampe → terre
 * Disjoncteur + interrupteur fermés = lampe allumée = logo JE ELEC éclairé (état par défaut).
 * Deux mises en page (desktop large / mobile compacte) pour garder des cibles tactiles confortables.
 */
const power = usePower()
// Allumé par défaut : on peut couper / rallumer le circuit
const breaker = ref(true)
const sw = ref(true)

const seg2 = computed(() => breaker.value)
const seg3 = computed(() => breaker.value && sw.value)
watchEffect(() => { power.value = seg3.value })
watch(seg3, (on) => {
  if (on)
    useTrackEvent('hero_schematic_lit')
})

function toggle(which: 'breaker' | 'sw') {
  if (which === 'breaker')
    breaker.value = !breaker.value
  else
    sw.value = !sw.value
  clack(which === 'breaker' ? breaker.value : sw.value)
}

const step = computed(() => (seg3.value ? 3 : !breaker.value ? 1 : 2))
const next = computed(() => (step.value === 1 ? 'breaker' : step.value === 2 && !sw.value ? 'sw' : null))

interface Layout { id: string, W: number, H: number, y: number, src: number, brk: number, sw: number, lamp: number, end: number, ground?: number }
const layouts: Layout[] = [
  { id: 'desktop', W: 1200, H: 120, y: 48, src: 40, brk: 300, sw: 600, lamp: 860, end: 1188, ground: 1030 },
  { id: 'mobile', W: 400, H: 132, y: 52, src: 22, brk: 120, sw: 235, lamp: 340, end: 394 },
]

const root = ref<HTMLElement>()
useDrawOnScroll(root, { immediate: true, duration: 1.2 })
</script>

<template>
  <div ref="root" class="select-none">
    <svg
      v-for="L in layouts"
      :key="L.id"
      :viewBox="`0 0 ${L.W} ${L.H}`"
      class="h-auto w-full overflow-visible"
      :class="L.id === 'desktop' ? 'hidden sm:block' : 'sm:hidden'"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <title>Schéma électrique interactif : basculez le disjoncteur ou l'interrupteur pour couper ou rallumer la lampe.</title>

      <!-- ── Fils : tracé de base (dessiné au chargement) ── -->
      <g stroke="#55575c" stroke-width="2.5">
        <path data-draw :d="`M${L.src + 14} ${L.y} H${L.brk - 26}`" />
        <path data-draw :d="`M${L.brk + 26} ${L.y} H${L.sw - 26}`" />
        <path data-draw :d="`M${L.sw + 26} ${L.y} H${L.lamp - 22}`" />
        <path data-draw :d="`M${L.lamp + 22} ${L.y} H${L.end}`" />
        <path v-if="L.ground" data-draw :d="`M${L.ground} ${L.y} V${L.y + 30} M${L.ground - 18} ${L.y + 30} H${L.ground + 18} M${L.ground - 12} ${L.y + 37} H${L.ground + 12} M${L.ground - 6} ${L.y + 44} H${L.ground + 6}`" />
      </g>

      <!-- ── Courant (animé quand le segment est sous tension) ── -->
      <g stroke="#f8b923" stroke-width="3.5" class="current">
        <path :d="`M${L.src + 14} ${L.y} H${L.brk - 26}`" data-live="true" />
        <path :d="`M${L.brk + 26} ${L.y} H${L.sw - 26}`" :data-live="String(seg2)" />
        <path :d="`M${L.sw + 26} ${L.y} H${L.lamp - 22}`" :data-live="String(seg3)" />
        <path :d="`M${L.lamp + 22} ${L.y} H${L.end}`" :data-live="String(seg3)" />
      </g>

      <!-- ── Source 230 V ── -->
      <g data-node>
        <circle :cx="L.src" :cy="L.y" r="14" fill="#f8b923" />
        <path :d="`M${L.src - 7} ${L.y} q3.5 -6 7 0 t7 0`" stroke="#121315" stroke-width="2.2" />
        <text :x="L.src" :y="L.y + 34" text-anchor="middle" class="fill-ink-400 font-mono text-[11px]" stroke="none">230 V</text>
      </g>

      <!-- ── Disjoncteur (contact + croix) ── -->
      <g
        role="button"
        tabindex="0"
        class="cursor-pointer outline-none focus-visible:[&>rect]:stroke-brand-400"
        :aria-pressed="breaker"
        :aria-label="`Disjoncteur ${breaker ? 'enclenché' : 'ouvert'} : basculer`"
        @click="toggle('breaker')"
        @keydown.enter.prevent="toggle('breaker')"
        @keydown.space.prevent="toggle('breaker')"
      >
        <rect :x="L.brk - 38" :y="L.y - 38" width="76" height="76" rx="14" fill="white" fill-opacity="0.03" stroke="white" stroke-opacity="0.08" />
        <circle v-if="next === 'breaker'" :cx="L.brk" :cy="L.y" r="30" stroke="#f8b923" stroke-width="2" class="pulse" />
        <circle data-node :cx="L.brk - 24" :cy="L.y" r="3.5" fill="#d5d6d9" stroke="none" />
        <path
          :d="`M${L.brk - 24} ${L.y} L${L.brk + 24} ${L.y}`"
          :stroke="breaker ? '#f8b923' : '#d5d6d9'"
          stroke-width="3.5"
          class="lever"
          :style="{ transformOrigin: `${L.brk - 24}px ${L.y}px`, transform: breaker ? 'rotate(0deg)' : 'rotate(-32deg)' }"
        />
        <path :d="`M${L.brk + 18} ${L.y - 6} l12 12 M${L.brk + 30} ${L.y - 6} l-12 12`" :stroke="breaker ? '#f8b923' : '#8a8c92'" stroke-width="2.5" />
        <text :x="L.brk" :y="L.y + 34" text-anchor="middle" class="font-mono text-[11px]" :fill="breaker ? '#f8b923' : '#8a8c92'" stroke="none">
          {{ L.id === 'mobile' ? 'DISJ.' : 'DISJONCTEUR' }} · {{ breaker ? 'ON' : 'OFF' }}
        </text>
      </g>

      <!-- ── Interrupteur ── -->
      <g
        role="button"
        tabindex="0"
        class="cursor-pointer outline-none focus-visible:[&>rect]:stroke-brand-400"
        :aria-pressed="sw"
        :aria-label="`Interrupteur ${sw ? 'fermé' : 'ouvert'} : basculer`"
        @click="toggle('sw')"
        @keydown.enter.prevent="toggle('sw')"
        @keydown.space.prevent="toggle('sw')"
      >
        <rect :x="L.sw - 38" :y="L.y - 38" width="76" height="76" rx="14" fill="white" fill-opacity="0.03" stroke="white" stroke-opacity="0.08" />
        <circle v-if="next === 'sw'" :cx="L.sw" :cy="L.y" r="30" stroke="#f8b923" stroke-width="2" class="pulse" />
        <circle data-node :cx="L.sw - 24" :cy="L.y" r="3.5" fill="#d5d6d9" stroke="none" />
        <circle data-node :cx="L.sw + 24" :cy="L.y" r="3.5" fill="none" :stroke="sw ? '#f8b923' : '#d5d6d9'" stroke-width="2" />
        <path
          :d="`M${L.sw - 24} ${L.y} L${L.sw + 21} ${L.y}`"
          :stroke="sw && breaker ? '#f8b923' : '#d5d6d9'"
          stroke-width="3.5"
          class="lever"
          :style="{ transformOrigin: `${L.sw - 24}px ${L.y}px`, transform: sw ? 'rotate(0deg)' : 'rotate(-32deg)' }"
        />
        <text :x="L.sw" :y="L.y + 34" text-anchor="middle" class="font-mono text-[11px]" :fill="sw ? '#f8b923' : '#8a8c92'" stroke="none">
          {{ L.id === 'mobile' ? 'INTER.' : 'INTERRUPTEUR' }} · {{ sw ? 'ON' : 'OFF' }}
        </text>
      </g>

      <!-- ── Lampe ── -->
      <g data-node>
        <circle :cx="L.lamp" :cy="L.y" r="22" :fill="seg3 ? '#f8b923' : '#1c1d20'" :stroke="seg3 ? '#fccb4d' : '#8a8c92'" stroke-width="2.5" class="lamp" />
        <path :d="`M${L.lamp - 15.5} ${L.y - 15.5} L${L.lamp + 15.5} ${L.y + 15.5} M${L.lamp + 15.5} ${L.y - 15.5} L${L.lamp - 15.5} ${L.y + 15.5}`" :stroke="seg3 ? '#121315' : '#8a8c92'" stroke-opacity="0.7" stroke-width="2.5" />
        <text :x="L.lamp" :y="L.y + 40" text-anchor="middle" class="font-mono text-[11px]" :fill="seg3 ? '#f8b923' : '#8a8c92'" stroke="none">
          LAMPE
        </text>
      </g>

      <!-- Nœuds -->
      <circle v-if="L.ground" data-node :cx="L.ground" :cy="L.y" r="5" fill="#f8b923" />
      <rect data-node :x="L.end - 6" :y="L.y - 6" width="12" height="12" rx="2" :transform="`rotate(45 ${L.end} ${L.y})`" :fill="seg3 ? '#f8b923' : '#55575c'" />
    </svg>

  </div>
</template>

<style scoped>
.lever {
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), stroke 0.3s;
}
.current path {
  stroke-dasharray: 10 14;
  opacity: 0;
  transition: opacity 0.35s;
}
.current path[data-live="true"] {
  opacity: 1;
  animation: flow 0.9s linear infinite;
}
@keyframes flow {
  to { stroke-dashoffset: -24; }
}
.lamp {
  transition: fill 0.4s, stroke 0.4s;
}
.pulse {
  transform-box: fill-box;
  transform-origin: center;
  animation: pulse 1.6s ease-out infinite;
}
@keyframes pulse {
  from { opacity: 0.9; transform: scale(0.8); }
  to { opacity: 0; transform: scale(1.4); }
}
@media (prefers-reduced-motion: reduce) {
  .current path[data-live="true"], .pulse { animation: none; }
}
</style>
