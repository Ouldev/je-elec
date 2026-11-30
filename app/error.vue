<script setup lang="ts">
import type { NuxtError } from '#app'
import { business, telHref } from '~/data/business'

const props = defineProps<{ error: NuxtError }>()

useSeoMeta({ title: props.error.statusCode === 404 ? 'Page introuvable' : 'Erreur', robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <section class="bg-ink-950 text-white">
      <div class="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <Icon name="lucide:zap" class="size-14 text-brand-400" />
        <p class="mt-6 font-display text-6xl font-extrabold text-brand-400">
          {{ error.statusCode }}
        </p>
        <h1 class="mt-4 text-3xl font-bold !text-white">
          {{ error.statusCode === 404 ? 'Court-circuit : cette page n\'existe pas' : 'Une erreur est survenue' }}
        </h1>
        <p class="mt-4 max-w-md text-ink-300">
          Revenez à l'accueil ou appelez directement JE ELEC au {{ business.phone.display }}.
        </p>
        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <button type="button" class="btn btn-primary" @click="clearError({ redirect: '/' })">
            Retour à l'accueil
          </button>
          <a :href="telHref" class="btn btn-ghost">
            <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
          </a>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
