<script setup lang="ts">
/**
 * Fil conducteur décoratif façon schéma unifilaire (symboles normalisés) :
 * nœud → disjoncteur → lampe (qui s'allume) → dérivation vers la terre → prise.
 * Tracé au scroll via GSAP DrawSVGPlugin.
 */
const props = withDefaults(defineProps<{
  theme?: 'dark' | 'light'
  immediate?: boolean
}>(), { theme: 'light', immediate: false })

const root = ref<SVGSVGElement>()
useDrawOnScroll(root, { immediate: props.immediate, duration: 1.6 })

const stroke = computed(() => (props.theme === 'dark' ? '#6b6d73' : '#b0b2b7'))
</script>

<template>
  <svg
    ref="root"
    viewBox="0 0 1200 90"
    class="block h-auto w-full overflow-visible"
    fill="none"
    :stroke="stroke"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <!-- Ligne principale -->
    <path data-draw d="M0 40 H300" />
    <!-- Disjoncteur : contact ouvert + croix -->
    <path data-draw d="M300 40 L344 20" />
    <path data-draw d="M338 34 L350 46 M350 34 L338 46" />
    <path data-draw d="M344 40 H560" />
    <!-- Lampe -->
    <circle data-lamp cx="590" cy="40" r="22" fill="#f8b923" style="filter: drop-shadow(0 0 14px rgba(248,185,35,0.75))" :stroke="stroke" />
    <path data-draw d="M574.4 24.4 L605.6 55.6 M605.6 24.4 L574.4 55.6" stroke="#121315" stroke-opacity="0.55" />
    <path data-draw d="M612 40 H1200" />
    <!-- Dérivation vers la terre -->
    <path data-draw d="M860 40 V66 M842 66 H878 M848 73 H872 M854 80 H866" />
    <!-- Prise de courant (demi-cercle) -->
    <path data-draw d="M1060 40 V24 M1044 24 A16 16 0 0 1 1076 24" />
    <!-- Nœuds de connexion -->
    <circle data-node cx="60" cy="40" r="5" fill="#f8b923" stroke="none" />
    <circle data-node cx="860" cy="40" r="5" fill="#f8b923" stroke="none" />
    <circle data-node cx="1060" cy="40" r="5" fill="#f8b923" stroke="none" />
    <rect data-node x="1188" y="34" width="12" height="12" rx="2" transform="rotate(45 1194 40)" fill="#f8b923" stroke="none" />
  </svg>
</template>
