<script setup lang="ts">
/**
 * Lien d'ancre animé par GSAP. Fonctionne sans JS (lien natif + scroll-margin-top).
 * `to` : "#services" (même page) ou "/#services" (autre page).
 */
const props = defineProps<{ to: string }>()

const route = useRoute()
const router = useRouter()

function onClick(e: MouseEvent) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)
    return
  const [path = '', hash = ''] = props.to.split('#')
  if (!hash)
    return
  e.preventDefault()
  if (!path || path === route.path) {
    history.replaceState(history.state, '', `#${hash}`)
    smoothScrollTo(`#${hash}`)
  }
  else {
    router.push({ path, hash: `#${hash}` })
  }
}
</script>

<template>
  <a :href="to" @click="onClick"><slot /></a>
</template>
