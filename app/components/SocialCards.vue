<script setup lang="ts">
import { business } from '~/data/business'

/**
 * Remplace le widget Facebook (fil vide pour les pages "nouvelle expérience"
 * et les visiteurs non connectés). Aucun script ni cookie tiers.
 */
const cards = [
  {
    href: business.socials.facebook,
    icon: 'simple-icons:facebook',
    name: 'Facebook',
    handle: 'JE ELEC',
    text: 'Chantiers, conseils et actualités de l\'entreprise.',
    color: '#1877f2',
  },
  {
    href: business.socials.instagram,
    icon: 'simple-icons:instagram',
    name: 'Instagram',
    handle: '@je_elec_',
    text: 'Nos réalisations en photos : tableaux, bornes, alarmes, rénovations.',
    color: '#e4405f',
  },
]
</script>

<template>
  <ul class="grid gap-4">
    <li v-for="c in cards" :key="c.name">
      <a
        :href="c.href"
        target="_blank"
        rel="noopener"
        class="group flex items-center gap-5 rounded-2xl border border-ink-200 bg-white p-5 transition-colors hover:border-brand-400 sm:p-6"
      >
        <span class="relative flex size-14 shrink-0 items-center justify-center" aria-hidden="true">
          <span class="absolute inset-[12%] rotate-45 rounded-[22%] transition-transform duration-300 group-hover:rotate-[135deg]" :style="{ backgroundColor: c.color }" />
          <Icon :name="c.icon" class="relative size-6 text-white" />
        </span>
        <span class="flex-1">
          <span class="block font-mono text-[11px] tracking-wider text-ink-500 uppercase">{{ c.name }}</span>
          <span class="block font-display text-lg font-semibold text-ink-900">{{ c.handle }}</span>
          <span class="mt-0.5 block text-sm text-ink-600">{{ c.text }}</span>
        </span>
        <span class="hidden shrink-0 items-center gap-1 text-sm font-semibold text-ink-900 group-hover:text-brand-700 sm:inline-flex">
          Suivre <Icon name="lucide:arrow-up-right" class="size-4" />
        </span>
      </a>
    </li>
  </ul>
</template>
