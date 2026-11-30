<script setup lang="ts">
/** Les 4 tuiles du logo en filaire (décor). */
withDefaults(defineProps<{ variant?: 'dark' | 'light' }>(), { variant: 'dark' })
</script>

<template>
  <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" focusable="false">
    <g stroke-width="1.5" :stroke="variant === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(18,19,21,0.18)'">
      <!-- haut / bas : gris -->
      <rect x="100" y="16" width="48" height="48" rx="9" transform="rotate(45 100 16)" />
      <rect x="100" y="104" width="48" height="48" rx="9" transform="rotate(45 100 104)" />
    </g>
    <g stroke-width="1.5" :stroke="variant === 'dark' ? 'rgba(248,185,35,0.55)' : 'rgba(18,19,21,0.35)'" :fill="variant === 'dark' ? 'rgba(248,185,35,0.08)' : 'rgba(255,255,255,0.18)'">
      <!-- gauche / droite : jaunes -->
      <rect x="56" y="60" width="48" height="48" rx="9" transform="rotate(45 56 60)" />
      <rect x="144" y="60" width="48" height="48" rx="9" transform="rotate(45 144 60)" />
    </g>
  </svg>
</template>
