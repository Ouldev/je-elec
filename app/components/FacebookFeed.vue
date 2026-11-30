<script setup lang="ts">
import { business } from '~/data/business'

/**
 * Fil Facebook en "façade" : l'iframe Meta (lourde + cookies tiers) n'est
 * chargée qu'au clic. Bon pour les Core Web Vitals et conforme RGPD.
 */
const loaded = ref(false)
const src = computed(() => {
  const params = new URLSearchParams({
    href: business.socials.facebook,
    tabs: 'timeline',
    width: '500',
    height: '640',
    small_header: 'true',
    adapt_container_width: 'true',
    hide_cover: 'false',
    show_facepile: 'false',
  })
  return `https://www.facebook.com/plugins/page.php?${params}`
})
</script>

<template>
  <div class="mx-auto w-full max-w-[500px] overflow-hidden rounded-2xl border border-ink-200 bg-white">
    <iframe
      v-if="loaded"
      :src="src"
      title="Publications Facebook de JE ELEC"
      width="500"
      height="640"
      class="block h-[640px] w-full border-0"
      loading="lazy"
      allow="encrypted-media; clipboard-write; web-share"
    />
    <div v-else class="flex min-h-[340px] flex-col items-center justify-center gap-4 bg-ink-50 p-8 text-center">
      <span class="inline-flex size-14 items-center justify-center rounded-full bg-[#1877f2] text-white">
        <Icon name="simple-icons:facebook" class="size-7" />
      </span>
      <p class="font-display text-lg font-semibold text-ink-900">
        Nos dernières réalisations sur Facebook
      </p>
      <p class="max-w-sm text-sm text-ink-600">
        L'affichage du fil charge un contenu de Meta (Facebook), susceptible de déposer des cookies.
      </p>
      <div class="flex flex-col gap-2 sm:flex-row">
        <button type="button" class="btn btn-dark !py-2.5" @click="loaded = true">
          Afficher les publications
        </button>
        <a :href="business.socials.facebook" target="_blank" rel="noopener" class="btn border border-ink-200 !py-2.5 text-ink-700 hover:bg-white">
          Ouvrir Facebook
        </a>
      </div>
    </div>
  </div>
</template>
