<script setup lang="ts">
const { visible, read, accept, refuse } = useConsent()
onMounted(read)
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-4 opacity-0"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="translate-y-4 opacity-0"
  >
    <div
      v-if="visible"
      role="dialog"
      aria-live="polite"
      aria-labelledby="consent-title"
      class="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-xl rounded-2xl border border-ink-200 bg-white p-5 shadow-2xl sm:bottom-5"
    >
      <p id="consent-title" class="flex items-center gap-2 font-display font-semibold text-ink-900">
        <Icon name="lucide:cookie" class="size-5 text-brand-500" /> Mesure d'audience
      </p>
      <p class="mt-2 text-sm text-ink-600">
        Nous utilisons Google Analytics pour savoir comment le site est utilisé et l'améliorer. Aucune donnée n'est collectée sans votre accord.
        <NuxtLink to="/confidentialite" class="underline hover:text-ink-900">En savoir plus</NuxtLink>
      </p>
      <div class="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="button" class="btn border border-ink-200 !py-2.5 text-ink-700 hover:bg-ink-50" @click="refuse">
          Refuser
        </button>
        <button type="button" class="btn btn-dark !py-2.5" @click="accept">
          Accepter
        </button>
      </div>
    </div>
  </Transition>
</template>
