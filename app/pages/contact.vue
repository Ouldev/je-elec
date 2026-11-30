<script setup lang="ts">
import { business, mailHref, telHref } from '~/data/business'

useSeoMeta({
  title: 'Contact et devis gratuit – Électricien à Givet',
  description:
    'Contactez JE ELEC au 06 71 76 87 79 ou via le formulaire pour un devis gratuit ou un dépannage électrique à Givet, Fromelennes et dans la Pointe des Ardennes.',
})
defineOgImage('Page', { title: 'Contact & devis gratuit', description: '06 71 76 87 79 · jeelec08@gmail.com' })

const route = useRoute()
const defaultService = typeof route.query.service === 'string' ? route.query.service : undefined
const defaultMessage = typeof route.query.message === 'string' ? route.query.message.slice(0, 2000) : undefined
const { trackCall, trackEmail } = useTracking()
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Contact"
      title="Demandez votre devis gratuit"
      lead="Décrivez votre projet ou votre panne : Jordan vous recontacte rapidement. Pour une urgence, privilégiez le téléphone."
      :breadcrumbs="[{ label: 'Contact' }]"
    />

    <section class="container-site grid gap-10 py-16 lg:grid-cols-[1fr_1.6fr] lg:py-24">
      <div class="space-y-4">
        <a :href="telHref" class="flex items-center gap-4 rounded-2xl bg-brand-400 p-6 text-ink-950 transition-colors hover:bg-brand-300" @click="trackCall('contact_page')">
          <Icon name="lucide:phone" class="size-7" />
          <span>
            <span class="block text-sm font-medium">Appel direct</span>
            <span class="block font-display text-2xl font-bold">{{ business.phone.display }}</span>
          </span>
        </a>
        <a :href="mailHref" class="flex items-center gap-4 rounded-2xl border border-ink-200 p-6 hover:border-brand-400" @click="trackEmail('contact_page')">
          <Icon name="lucide:mail" class="size-6 text-brand-500" />
          <span>
            <span class="block text-sm text-ink-500">E-mail</span>
            <span class="block font-semibold break-all text-ink-900">{{ business.email }}</span>
          </span>
        </a>
        <div class="flex items-start gap-4 rounded-2xl border border-ink-200 p-6">
          <Icon name="lucide:map-pin" class="mt-0.5 size-6 text-brand-500" />
          <address class="not-italic">
            <span class="block text-sm text-ink-500">Adresse</span>
            <span class="block font-semibold text-ink-900">{{ business.address.street }}<br>{{ business.address.postalCode }} {{ business.address.city }}</span>
          </address>
        </div>
        <div class="flex items-start gap-4 rounded-2xl border border-ink-200 p-6">
          <Icon name="lucide:clock" class="mt-0.5 size-6 text-brand-500" />
          <div>
            <span class="block text-sm text-ink-500">Horaires</span>
            <p v-for="h in business.openingHours" :key="h.label" class="font-semibold text-ink-900">
              {{ h.label }} : {{ h.opens.replace(':', 'h') }} – {{ h.closes.replace(':', 'h') }}
            </p>
          </div>
        </div>
        <a v-if="business.googleReviewUrl" :href="business.googleReviewUrl" target="_blank" rel="noopener" class="flex items-center gap-4 rounded-2xl border border-ink-200 p-6 hover:border-brand-400">
          <Icon name="lucide:star" class="size-6 text-brand-500" />
          <span class="font-semibold text-ink-900">Laisser un avis Google</span>
        </a>
      </div>

      <ContactForm :default-service="defaultService" :default-message="defaultMessage" />
    </section>
  </div>
</template>
