<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  lead?: string
  breadcrumbs?: { label: string, to?: string }[]
}>()
</script>

<template>
  <section class="relative overflow-hidden bg-ink-950 text-white">
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(248,185,35,0.18),transparent_55%)]" aria-hidden="true" />
    <div class="bg-blueprint pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_70%)]" aria-hidden="true" />
    <LogoDiamonds class="pointer-events-none absolute top-1/2 right-[4%] hidden size-72 -translate-y-1/2 lg:block xl:size-80" />
    <div class="container-site relative py-14 lg:py-20">
      <AppBreadcrumbs v-if="breadcrumbs" :items="breadcrumbs" class="mb-6" />
      <p v-if="eyebrow" class="eyebrow !text-brand-400">
        {{ eyebrow }}
      </p>
      <h1 class="mt-3 max-w-3xl text-3xl font-bold !text-white sm:text-4xl lg:text-5xl">
        {{ title }}
      </h1>
      <p v-if="lead" class="mt-5 max-w-2xl text-base leading-relaxed text-ink-200 sm:text-lg">
        {{ lead }}
      </p>
      <slot />
    </div>
  </section>
</template>
