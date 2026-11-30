import type { RouterConfig } from '@nuxt/schema'

/**
 * Les ancres (#services, #faq…) sont animées avec GSAP ScrollToPlugin.
 * - même page : scroll immédiat
 * - autre page : on attend le rendu de la nouvelle page
 */
export default <RouterConfig>{
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition)
      return savedPosition

    if (to.hash) {
      const nuxtApp = useNuxtApp()
      if (to.path === from.path) {
        smoothScrollTo(to.hash)
        return false
      }
      return new Promise((resolve) => {
        nuxtApp.hooks.hookOnce('page:finish', () => {
          requestAnimationFrame(() => smoothScrollTo(to.hash))
          resolve(false)
        })
      })
    }

    if (to.path === from.path)
      return false
    return { top: 0 }
  },
}
