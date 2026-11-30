<script setup lang="ts">
import type { tools } from '~/data/tools'

defineProps<{ tool: (typeof tools)[number], compact?: boolean }>()
</script>

<template>
  <NuxtLink
    :to="tool.to"
    class="group relative flex gap-5 overflow-hidden rounded-2xl border border-ink-200 bg-white p-6 transition-colors hover:border-brand-400"
    :class="compact ? 'flex-row items-center' : 'flex-col sm:flex-row sm:items-center'"
  >
    <DiamondIcon :icon="tool.icon" tone="brand" size="lg" class="transition-transform group-hover:scale-110" />
    <div class="flex-1">
      <p class="font-mono text-[11px] tracking-wider text-brand-600">
        OUTIL GRATUIT
      </p>
      <p class="mt-1 font-display text-lg font-semibold text-ink-900">
        {{ tool.title }}
      </p>
      <p v-if="!compact" class="mt-1 text-sm text-ink-600">
        {{ tool.text }}
      </p>
    </div>
    <span class="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-ink-900 group-hover:text-brand-700">
      {{ tool.cta }} <Icon name="lucide:arrow-right" class="size-4 transition-transform group-hover:translate-x-1" />
    </span>
  </NuxtLink>
</template>
