<script setup lang="ts">
import { business, telHref } from '~/data/business'

const nav = [
  { to: '/services', label: 'Services' },
  { to: '/zone-intervention', label: 'Zone d\'intervention' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

const open = ref(false)
const scrolled = ref(false)
const route = useRoute()
const { trackCall } = useTracking()

watch(() => route.fullPath, () => { open.value = false })

onMounted(() => {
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
        <img src="/logo-96.webp" alt="" width="44" height="45" class="h-10 w-auto lg:h-11">
        <span class="flex flex-col leading-none">
          <span class="font-display text-xl font-extrabold tracking-tight text-white">JE <span class="text-brand-400">ELEC</span></span>
          <span class="mt-1 hidden text-[11px] font-medium tracking-wide text-ink-300 sm:block">Électricité générale · Givet</span>
        </span>
      </NuxtLink>

      <nav aria-label="Navigation principale" class="hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in nav" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="rounded-full px-4 py-2 text-sm font-medium text-ink-200 transition-colors hover:text-white"
              active-class="!text-brand-400"
            >
              {{ item.label }}
            </NuxtLink>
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
                  <li v-for="item in [{ to: '/', label: 'Accueil' }, ...nav]" :key="item.to">
                    <NuxtLink
                      :to="item.to"
                      class="block rounded-xl px-4 py-3 text-lg font-medium text-ink-100 hover:bg-white/5"
                      exact-active-class="!text-brand-400 bg-white/5"
                    >
                      {{ item.label }}
                    </NuxtLink>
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
