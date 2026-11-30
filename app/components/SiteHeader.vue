<script setup lang="ts">
import { business, telHref } from '~/data/business'

// One-page : le menu pointe vers les sections de l'accueil (scroll GSAP)
const nav = [
  { id: 'services', label: 'Services' },
  { id: 'zone', label: 'Zone & entreprise' },
  { id: 'outils', label: 'Outils' },
  { id: 'contact', label: 'Contact' },
]

const open = ref(false)
const power = usePower()
const scrolled = ref(false)
const route = useRoute()
const { trackCall } = useTracking()

watch(() => route.fullPath, () => { open.value = false })

// Scrollspy : surligne la section visible (accueil uniquement)
const current = ref<string | null>(null)
let spy: IntersectionObserver | undefined
function watchSections() {
  spy?.disconnect()
  current.value = null
  if (route.path !== '/')
    return
  nextTick(() => {
    spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting)
          current.value = e.target.id
      }
    }, { rootMargin: '-45% 0px -50% 0px' })
    for (const item of nav) {
      const el = document.getElementById(item.id)
      if (el)
        spy.observe(el)
    }
  })
}
watch(() => route.path, watchSections)

// Menu mobile : Reka verrouille le scroll tant que le tiroir est ouvert → on ferme puis on scrolle.
const router = useRouter()
function goTo(id: string) {
  open.value = false
  setTimeout(() => {
    if (route.path === '/') {
      history.replaceState(history.state, '', `#${id}`)
      smoothScrollTo(`#${id}`)
    }
    else {
      router.push({ path: '/', hash: `#${id}` })
    }
  }, 280)
}
onBeforeUnmount(() => spy?.disconnect())

onMounted(() => {
  watchSections()
  const onScroll = () => { scrolled.value = window.scrollY > 8 }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
})
</script>

<template>
  <header
    data-site-header
    class="sticky top-0 z-50 border-b transition-colors duration-300"
    :class="scrolled ? 'border-white/10 bg-ink-950/95 backdrop-blur' : 'border-transparent bg-ink-950'"
  >
    <div class="container-site flex h-16 items-center justify-between gap-4 lg:h-20">
      <NuxtLink to="/" class="flex items-center gap-3" aria-label="JE ELEC – accueil">
        <img
          src="/logo-96.webp"
          alt=""
          width="44"
          height="45"
          class="h-10 w-auto transition-[filter,transform] duration-700 lg:h-11"
          :class="power ? 'scale-110 brightness-125 drop-shadow-[0_0_14px_rgba(248,185,35,0.95)]' : ''"
        >
        <span class="flex flex-col leading-none">
          <span class="font-display text-xl font-extrabold tracking-tight text-white">JE <span class="text-brand-400 transition-[text-shadow] duration-700" :class="{ '[text-shadow:0_0_16px_rgba(248,185,35,0.9)]': power }">ELEC</span></span>
          <span class="mt-1 hidden text-[11px] font-medium tracking-wide text-ink-300 sm:block">Électricité générale · Givet</span>
        </span>
      </NuxtLink>

      <nav aria-label="Navigation principale" class="hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in nav" :key="item.id">
            <AnchorLink
              :to="`/#${item.id}`"
              class="relative rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-white"
              :class="current === item.id ? 'text-brand-400' : 'text-ink-200'"
              :aria-current="current === item.id ? 'location' : undefined"
            >
              {{ item.label }}
              <span class="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rotate-45 bg-brand-400 transition-opacity" :class="current === item.id ? 'opacity-100' : 'opacity-0'" aria-hidden="true" />
            </AnchorLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <a :href="telHref" class="btn btn-primary hidden !py-2.5 sm:inline-flex" @click="trackCall('header')">
          <Icon name="lucide:phone" class="size-4" />
          {{ business.phone.display }}
        </a>

        <DialogRoot v-model:open="open">
          <DialogTrigger
            class="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-label="Ouvrir le menu"
          >
            <Icon name="lucide:menu" class="size-6" />
          </DialogTrigger>
          <DialogPortal>
            <DialogOverlay class="fixed inset-0 z-[70] bg-ink-950/60 backdrop-blur-sm data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out" />
            <DialogContent
              class="fixed inset-y-0 right-0 z-[80] flex w-[85vw] max-w-sm flex-col bg-ink-950 p-6 text-white shadow-2xl data-[state=open]:animate-drawer-in data-[state=closed]:animate-drawer-out"
            >
              <div class="flex items-center justify-between">
                <DialogTitle class="font-display text-xl font-extrabold !text-white">
                  JE <span class="text-brand-400">ELEC</span>
                </DialogTitle>
                <DialogClose class="inline-flex size-11 items-center justify-center rounded-full hover:bg-white/10" aria-label="Fermer le menu">
                  <Icon name="lucide:x" class="size-6" />
                </DialogClose>
              </div>
              <DialogDescription class="sr-only">
                Navigation du site JE ELEC
              </DialogDescription>
              <nav aria-label="Navigation mobile" class="mt-8 flex-1">
                <ul class="space-y-1">
                  <li v-for="item in nav" :key="item.id">
                    <a
                      :href="`/#${item.id}`"
                      class="block rounded-xl px-4 py-3 text-lg font-medium hover:bg-white/5"
                      :class="current === item.id ? 'bg-white/5 text-brand-400' : 'text-ink-100'"
                      @click.prevent="goTo(item.id)"
                    >
                      {{ item.label }}
                    </a>
                  </li>
                </ul>
              </nav>
              <a :href="telHref" class="btn btn-primary w-full" @click="trackCall('mobile_menu')">
                <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
              </a>
            </DialogContent>
          </DialogPortal>
        </DialogRoot>
      </div>
    </div>
  </header>
</template>
