<script setup lang="ts">
import type { Service } from '~/data/services'
import { services } from '~/data/services'

const props = defineProps<{ service: Service, headingLevel?: 'h2' | 'h3' }>()

/** Repérage façon tableau électrique : chaque service garde son numéro de circuit. */
const circuit = computed(() => `C${String(services.findIndex(s => s.slug === props.service.slug) + 1).padStart(2, '0')}`)
</script>

<template>
  <VuebitsSpotlightCard
    class-name="group h-full !rounded-2xl !p-0"
    spotlight-color="rgba(248, 185, 35, 0.22)"
    :spotlight-size="260"
  >
    <NuxtLink :to="`/services/${service.slug}`" class="relative z-[2] flex h-full flex-col p-6 sm:p-7">
      <div class="flex items-start justify-between">
        <DiamondIcon :icon="service.icon" tone="glass" size="lg" class="-ml-2 -mt-2 transition-transform duration-300 group-hover:scale-110" />
        <!-- Étiquette de repérage -->
        <span class="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] tracking-wider text-ink-400 transition-colors group-hover:border-brand-400/40 group-hover:text-brand-400">
          {{ circuit }}
        </span>
      </div>
      <component :is="headingLevel ?? 'h3'" class="mt-4 text-lg font-semibold !text-white">
        {{ service.name }}
      </component>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-300">
        {{ service.excerpt }}
      </p>
      <span class="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-400">
        En savoir plus
        <Icon name="lucide:arrow-right" class="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </NuxtLink>
  </VuebitsSpotlightCard>
</template>
