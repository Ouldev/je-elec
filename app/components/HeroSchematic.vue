<script setup lang="ts">
/**
 * Schéma unifilaire interactif : 230 V → interrupteur → lampe → terre.
 * Interrupteur fermé (état par défaut) = lampe allumée = logo JE ELEC éclairé.
 * Deux mises en page (desktop large / mobile compacte) pour garder une cible tactile confortable.
 */
// L'interrupteur EST l'état partagé (pas de copie) → header et hero cohérents dès le rendu serveur
const sw = usePower()
watch(sw, (on) => {
  if (on)
    useTrackEvent('hero_schematic_lit')
})

// Délai d'allumage : la couleur suit le courant (aucun délai à l'extinction)
const delay = (s: number) => (sw.value ? `${s}s` : '0s')

function toggle() {
  sw.value = !sw.value
  clack(sw.value)
}

interface Layout { id: string, W: number, H: number, y: number, src: number, sw: number, lamp: number, end: number, ground?: number }
const layouts: Layout[] = [
  { id: 'desktop', W: 1200, H: 96, y: 44, src: 40, sw: 520, lamp: 860, end: 1188, ground: 1030 },
  { id: 'mobile', W: 400, H: 96, y: 48, src: 22, sw: 175, lamp: 320, end: 394 },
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
      <title>Schéma électrique interactif : basculez l'interrupteur pour couper ou rallumer la lampe.</title>

      <!-- ── Fils : tracé de base (dessiné au chargement) ── -->
      <g stroke="#55575c" stroke-width="2.5">
        <path data-draw :d="`M${L.src + 14} ${L.y} H${L.sw - 26}`" />
        <path data-draw :d="`M${L.sw + 26} ${L.y} H${L.lamp - 22}`" />
        <path data-draw :d="`M${L.lamp + 22} ${L.y} H${L.end}`" />
        <path v-if="L.ground" data-draw :d="`M${L.ground} ${L.y} V${L.y + 30} M${L.ground - 18} ${L.y + 30} H${L.ground + 18} M${L.ground - 12} ${L.y + 37} H${L.ground + 12} M${L.ground - 6} ${L.y + 44} H${L.ground + 6}`" />
      </g>

      <!-- ── Courant (animé quand le segment est sous tension) ── -->
      <g stroke="#f8b923" stroke-width="3.5" class="current">
        <path :d="`M${L.src + 14} ${L.y} H${L.sw - 26}`" data-live="true" />
        <path :d="`M${L.sw + 26} ${L.y} H${L.lamp - 22}`" :data-live="String(sw)" />
        <path :d="`M${L.lamp + 22} ${L.y} H${L.end}`" :data-live="String(sw)" :style="{ '--d': delay(0.35) }" />
      </g>

      <!-- ── Source 230 V ── -->
      <g data-node>
        <circle :cx="L.src" :cy="L.y" r="14" fill="#f8b923" />
        <path :d="`M${L.src - 7} ${L.y} q3.5 -6 7 0 t7 0`" stroke="#121315" stroke-width="2.2" />
      </g>

      <!-- ── Interrupteur ── -->
      <g
        role="button"
        tabindex="0"
        class="cursor-pointer outline-none focus-visible:[&>rect]:stroke-brand-400"
        :aria-pressed="sw"
        :aria-label="`Interrupteur ${sw ? 'fermé' : 'ouvert'} : basculer`"
        @click="toggle"
        @keydown.enter.prevent="toggle"
        @keydown.space.prevent="toggle"
      >
        <rect :x="L.sw - 38" :y="L.y - 38" width="76" height="76" rx="14" fill="white" fill-opacity="0.03" stroke="white" stroke-opacity="0.08" />
        <circle v-if="!sw" :cx="L.sw" :cy="L.y" r="30" stroke="#f8b923" stroke-width="2" class="pulse" />
        <circle data-node :cx="L.sw - 24" :cy="L.y" r="3.5" fill="#d5d6d9" stroke="none" />
        <circle data-node :cx="L.sw + 24" :cy="L.y" r="3.5" fill="none" stroke-width="2" class="fx" :style="{ stroke: sw ? '#f8b923' : '#d5d6d9', '--d': delay(0.15) }" />
        <path
          :d="`M${L.sw - 24} ${L.y} L${L.sw + 21} ${L.y}`"
          stroke-width="3.5"
          class="lever"
          :style="{ stroke: sw ? '#f8b923' : '#d5d6d9', transformOrigin: `${L.sw - 24}px ${L.y}px`, transform: sw ? 'rotate(0deg)' : 'rotate(-32deg)' }"
        />
      </g>

      <!-- ── Lampe ── -->
      <g data-node>
        <circle :cx="L.lamp" :cy="L.y" r="22" stroke-width="2.5" class="fx lamp" :style="{ fill: sw ? '#f8b923' : '#1c1d20', stroke: sw ? '#fccb4d' : '#8a8c92' }" />
        <path :d="`M${L.lamp - 15.5} ${L.y - 15.5} L${L.lamp + 15.5} ${L.y + 15.5} M${L.lamp + 15.5} ${L.y - 15.5} L${L.lamp - 15.5} ${L.y + 15.5}`" stroke-opacity="0.7" stroke-width="2.5" class="fx lamp" :style="{ stroke: sw ? '#121315' : '#8a8c92' }" />
      </g>

      <!-- Nœuds -->
      <circle v-if="L.ground" data-node :cx="L.ground" :cy="L.y" r="5" fill="#f8b923" />
      <rect data-node :x="L.end - 6" :y="L.y - 6" width="12" height="12" rx="2" :transform="`rotate(45 ${L.end} ${L.y})`" class="fx" :style="{ fill: sw ? '#f8b923' : '#55575c', '--d': delay(0.55) }" />
    </svg>
  </div>
</template>

<style scoped>
.lever {
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), stroke 0.3s ease;
}
/* Couleurs animées (en style inline : transition fiable sur tous les navigateurs) */
.fx {
  transition: fill 0.35s ease, stroke 0.35s ease;
  transition-delay: var(--d, 0s);
}
.current path {
  stroke-dasharray: 10 14;
  opacity: 0;
  transition: opacity 0.35s ease;
  transition-delay: var(--d, 0s);
}
.current path[data-live="true"] {
  opacity: 1;
  animation: flow 0.9s linear infinite;
}
@keyframes flow {
  to { stroke-dashoffset: -24; }
}
.lamp {
  transition-duration: 0.5s;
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
