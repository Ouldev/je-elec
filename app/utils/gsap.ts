import type { gsap as GsapType } from 'gsap'

let promise: Promise<typeof GsapType> | null = null

/**
 * Charge GSAP + plugins à la demande (chunk séparé, hors du bundle initial).
 * ScrollToPlugin : ancres · ScrollTrigger + DrawSVGPlugin : tracés "schéma électrique".
 */
export function loadGsap() {
  promise ??= Promise.all([
    import('gsap'),
    import('gsap/ScrollToPlugin'),
    import('gsap/ScrollTrigger'),
    import('gsap/DrawSVGPlugin'),
  ]).then(([{ gsap }, { ScrollToPlugin }, { ScrollTrigger }, { DrawSVGPlugin }]) => {
    gsap.registerPlugin(ScrollToPlugin, ScrollTrigger, DrawSVGPlugin)
    return gsap
  })
  return promise
}

export function prefersReducedMotion() {
  return import.meta.client && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
