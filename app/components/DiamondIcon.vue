<script setup lang="ts">
/** Icône dans un losange, reprise des tuiles du logo JE ELEC. */
withDefaults(defineProps<{
  icon: string
  tone?: 'brand' | 'ink' | 'outline' | 'glass'
  size?: 'sm' | 'md' | 'lg'
}>(), { tone: 'brand', size: 'md' })

const sizes = {
  sm: { box: 'size-9', icon: 'size-4' },
  md: { box: 'size-12', icon: 'size-5' },
  lg: { box: 'size-16', icon: 'size-7' },
}
const tones = {
  brand: 'bg-brand-400 text-ink-950 shadow-[0_6px_20px_-6px_rgba(248,185,35,0.6)]',
  ink: 'bg-ink-500 text-white',
  outline: 'bg-transparent text-brand-500 ring-1 ring-brand-400/60',
  glass: 'bg-brand-400/10 text-brand-400 ring-1 ring-brand-400/30',
}
</script>

<template>
  <span class="relative inline-flex shrink-0 items-center justify-center" :class="sizes[size].box" aria-hidden="true">
    <span class="absolute inset-[14%] rotate-45 rounded-[22%]" :class="tones[tone]" />
    <Icon :name="icon" class="relative" :class="[sizes[size].icon, tone === 'brand' ? 'text-ink-950' : tone === 'ink' ? 'text-white' : 'text-brand-400']" />
  </span>
</template>
