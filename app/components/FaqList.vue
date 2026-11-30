<script setup lang="ts">
defineProps<{ items: { q: string, a: string }[] }>()
</script>

<template>
  <!-- unmount-on-hide=false : les réponses restent dans le HTML (lisibles par Google) -->
  <AccordionRoot
    type="single"
    collapsible
    :unmount-on-hide="false"
    class="divide-y divide-ink-200 rounded-2xl border border-ink-200 bg-white"
  >
    <AccordionItem v-for="(item, i) in items" :key="item.q" :value="`faq-${i}`" class="group">
      <AccordionHeader as="h3">
        <AccordionTrigger
          class="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left font-display text-base font-semibold text-ink-900 sm:p-6 sm:text-lg"
        >
          {{ item.q }}
          <span class="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition-transform duration-300 group-data-[state=open]:rotate-45">
            <Icon name="lucide:plus" class="size-4" />
          </span>
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent class="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <p class="px-5 pb-5 leading-relaxed text-ink-600 sm:px-6 sm:pb-6">
          {{ item.a }}
        </p>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
