<script setup lang="ts">
import { business, telHref } from '~/data/business'

withDefaults(defineProps<{ title?: string, text?: string }>(), {
  title: 'Un projet ou une panne ? Parlons-en.',
  text: 'Devis gratuit et sans engagement pour les particuliers et les professionnels de Givet, Fromelennes et de la Pointe des Ardennes.',
})
const { trackCall } = useTracking()
</script>

<template>
  <section class="container-site py-16 lg:py-20">
    <div class="relative overflow-hidden rounded-3xl bg-brand-400 px-6 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
      <LogoDiamonds variant="light" class="pointer-events-none absolute -right-12 -bottom-16 size-72 rotate-12 opacity-70" />
      <div class="relative max-w-2xl">
        <h2 class="text-2xl font-bold sm:text-3xl">
          {{ title }}
        </h2>
        <p class="mt-3 text-ink-800">
          {{ text }}
        </p>
      </div>
      <div class="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
        <a :href="telHref" class="btn btn-dark" @click="trackCall('cta_band')">
          <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
        </a>
        <AnchorLink to="/#contact" class="btn border border-ink-900/20 bg-white/60 text-ink-900 hover:bg-white">
          Demander un devis
        </AnchorLink>
      </div>
    </div>
  </section>
</template>
