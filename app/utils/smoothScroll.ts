/** Hauteur du header sticky, pour ne pas masquer le haut de la section ciblée. */
function headerOffset() {
  return (document.querySelector<HTMLElement>('[data-site-header]')?.offsetHeight ?? 0) + 16
}

/**
 * Scroll animé vers une ancre (`#services`) ou vers le haut de page.
 * Respecte `prefers-reduced-motion` et déplace le focus sur la cible (accessibilité).
 */
export async function smoothScrollTo(target: string | 0) {
  if (import.meta.server)
    return

  const el = target === 0 ? null : document.getElementById(decodeURIComponent(target.replace(/^#/, '')))
  if (target !== 0 && !el)
    return

  const reduced = prefersReducedMotion()
  const gsap = await loadGsap()

  await new Promise<void>((resolve) => {
    gsap.to(window, {
      duration: reduced ? 0 : 0.9,
      ease: 'power3.inOut',
      scrollTo: el ? { y: el, offsetY: headerOffset(), autoKill: true } : { y: 0, autoKill: true },
      onComplete: resolve,
      onInterrupt: resolve,
    })
  })

  if (el) {
    if (!el.hasAttribute('tabindex'))
      el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}
