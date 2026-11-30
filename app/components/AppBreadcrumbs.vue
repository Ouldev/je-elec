<script setup lang="ts">
const props = defineProps<{ items: { label: string, to?: string }[] }>()

const all = computed(() => [{ label: 'Accueil', to: '/' }, ...props.items])

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: all.value.map(i => ({ name: i.label, item: i.to })),
  }),
])
</script>

<template>
  <nav aria-label="Fil d'Ariane">
    <ol class="flex flex-wrap items-center gap-1 text-sm text-ink-300">
      <li v-for="(item, i) in all" :key="i" class="flex items-center gap-1">
        <Icon v-if="i > 0" name="lucide:chevron-right" class="size-3.5 text-ink-500" />
        <NuxtLink v-if="item.to && i < all.length - 1" :to="item.to" class="hover:text-brand-400">
          {{ item.label }}
        </NuxtLink>
        <span v-else aria-current="page" class="text-ink-100">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
