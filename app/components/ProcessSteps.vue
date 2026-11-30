<script setup lang="ts">
/**
 * Étapes reliées par un "fil" vertical : le courant (jaune) descend avec le scroll
 * et allume chaque étape en passant. Sans JS / reduced-motion : état final affiché.
 */
defineProps<{ steps: { t: string, d: string }[] }>()

const root = ref<HTMLOListElement>()
let ctx: { revert: () => void } | undefined

onMounted(async () => {
  if (!root.value || prefersReducedMotion())
    return
  const gsap = await loadGsap()
  const el = root.value
  if (!el)
    return
  ctx = gsap.context(() => {
    gsap.fromTo('[data-current]', { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
    })
    for (const step of el.querySelectorAll<HTMLElement>('[data-step]')) {
      gsap.fromTo(step.querySelector('[data-diamond]'), { backgroundColor: '#ececee' }, {
        backgroundColor: '#f8b923',
        duration: 0.3,
        scrollTrigger: { trigger: step, start: 'top 62%', toggleActions: 'play none none reverse' },
      })
    }
  }, el)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <ol ref="root" class="relative space-y-8">
    <!-- fil -->
    <span class="absolute top-5 bottom-5 left-5 w-0.5 -translate-x-1/2 bg-ink-200" aria-hidden="true" />
    <span data-current class="absolute top-5 bottom-5 left-5 w-0.5 origin-top -translate-x-1/2 bg-brand-400 shadow-[0_0_10px_rgba(248,185,35,0.7)]" aria-hidden="true" />

    <li v-for="(step, i) in steps" :key="step.t" data-step class="relative flex gap-5">
      <span class="relative z-10 flex size-10 shrink-0 items-center justify-center">
        <span data-diamond class="absolute inset-[6%] rotate-45 rounded-[22%] bg-brand-400 text-ink-950" aria-hidden="true" />
        <span class="relative font-mono text-sm font-bold text-ink-950">{{ String(i + 1).padStart(2, '0') }}</span>
      </span>
      <div class="pt-1.5">
        <h3 class="font-semibold text-ink-900">
          {{ step.t }}
        </h3>
        <p class="mt-1 text-ink-600">
          {{ step.d }}
        </p>
      </div>
    </li>
  </ol>
</template>
