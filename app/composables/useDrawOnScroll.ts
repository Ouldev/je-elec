import type { Ref } from 'vue'

interface DrawOptions {
  /** Déclenchement immédiat (hero) plutôt qu'au scroll */
  immediate?: boolean
  start?: string
  duration?: number
}

/**
 * Anime les tracés SVG d'un "schéma électrique" :
 * - `[data-draw]`  : traits dessinés progressivement (DrawSVGPlugin)
 * - `[data-node]`  : nœuds / symboles qui apparaissent après le tracé
 * - `[data-lamp]`  : lampe qui "s'allume" quand le courant arrive
 * Sans JS ou en prefers-reduced-motion, tout reste visible (état final).
 */
export function useDrawOnScroll(root: Ref<HTMLElement | SVGElement | null | undefined>, opts: DrawOptions = {}) {
  let ctx: { revert: () => void } | undefined

  onMounted(async () => {
    if (!root.value || prefersReducedMotion())
      return
    const gsap = await loadGsap()
    const el = root.value
    if (!el)
      return

    ctx = gsap.context(() => {
      const paths = el.querySelectorAll('[data-draw]')
      const nodes = el.querySelectorAll('[data-node]')
      const lamps = el.querySelectorAll('[data-lamp]')

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: opts.immediate ? undefined : { trigger: el, start: opts.start ?? 'top 85%', once: true },
      })
      tl.from(paths, { drawSVG: '0%', duration: opts.duration ?? 1.4, stagger: 0.12 })
      if (nodes.length)
        tl.from(nodes, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.35, stagger: 0.06, ease: 'back.out(2)' }, '-=0.9')
      if (lamps.length)
        tl.from(lamps, { fillOpacity: 0, filter: 'drop-shadow(0 0 0px rgba(248,185,35,0))', duration: 0.5, stagger: 0.15, ease: 'power1.out' }, '-=0.4')
    }, el)
  })

  onBeforeUnmount(() => ctx?.revert())
}
