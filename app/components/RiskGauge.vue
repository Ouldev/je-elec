<script setup lang="ts">
/** Cadran façon ampèremètre : value ∈ [0, 1]. */
const props = defineProps<{ value: number, color: string }>()

const C = { x: 120, y: 120, r: 92 }
const point = (t: number, r = C.r) => {
  const a = Math.PI - t * Math.PI
  return { x: C.x + r * Math.cos(a), y: C.y - r * Math.sin(a) }
}
const arc = (from: number, to: number) => {
  const a = point(from)
  const b = point(to)
  return `M${a.x.toFixed(2)} ${a.y.toFixed(2)} A${C.r} ${C.r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`
}
const zones = [
  { d: arc(0, 0.2), color: '#16a34a' },
  { d: arc(0.2, 0.5), color: '#f2a40b' },
  { d: arc(0.5, 1), color: '#dc2626' },
]
const ticks = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10
  const a = point(t, C.r - 16)
  const b = point(t, C.r - (i % 5 === 0 ? 30 : 24))
  return { a, b, major: i % 5 === 0 }
})

const needle = ref<SVGGElement>()
const angle = computed(() => -90 + Math.min(1, Math.max(0, props.value)) * 180)

async function animate() {
  if (!needle.value)
    return
  if (prefersReducedMotion()) {
    needle.value.setAttribute('transform', `rotate(${angle.value} ${C.x} ${C.y})`)
    return
  }
  const gsap = await loadGsap()
  gsap.fromTo(needle.value, { rotation: -90, svgOrigin: `${C.x} ${C.y}` }, { rotation: angle.value, svgOrigin: `${C.x} ${C.y}`, duration: 1.8, ease: 'elastic.out(1, 0.35)', delay: 0.2 })
}

onMounted(animate)
watch(angle, animate)
</script>

<template>
  <svg viewBox="0 0 240 140" class="block h-auto w-full max-w-[320px]" aria-hidden="true">
    <path :d="arc(0, 1)" fill="none" stroke="#ececee" stroke-width="16" stroke-linecap="round" />
    <path v-for="z in zones" :key="z.color" :d="z.d" fill="none" :stroke="z.color" stroke-width="10" />
    <line v-for="(t, i) in ticks" :key="i" :x1="t.a.x" :y1="t.a.y" :x2="t.b.x" :y2="t.b.y" stroke="#55575c" :stroke-width="t.major ? 2.5 : 1.2" stroke-linecap="round" />
    <text :x="C.x" y="78" text-anchor="middle" class="fill-ink-400 font-mono text-[9px] tracking-[0.25em]">RISQUE</text>
    <g ref="needle" :transform="`rotate(${angle} ${C.x} ${C.y})`">
      <path :d="`M${C.x - 4} ${C.y} L${C.x} ${C.y - C.r + 8} L${C.x + 4} ${C.y} Z`" :fill="color" />
    </g>
    <circle :cx="C.x" :cy="C.y" r="10" fill="#1c1d20" />
    <circle :cx="C.x" :cy="C.y" r="4" :fill="color" />
  </svg>
</template>
