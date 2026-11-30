<script setup lang="ts">
import { telHref } from '~/data/business'

useSeoMeta({
  title: 'Temps de recharge voiture électrique : calculateur prise, Green\'Up, borne',
  description:
    'Combien de temps pour recharger votre voiture électrique à la maison ? Comparez prise classique, prise Green\'Up et borne 7, 11 ou 22 kW selon votre batterie. Calcul gratuit.',
})
defineOgImage('Page', { title: 'Temps de recharge de votre voiture électrique', description: 'Prise, Green\'Up ou borne : le comparatif en 1 minute', tag: 'Outil gratuit' })

useSchemaOrg([
  {
    '@type': 'WebApplication',
    'name': 'Calculateur de temps de recharge',
    'applicationCategory': 'UtilitiesApplication',
    'operatingSystem': 'Tous',
    'isAccessibleForFree': true,
    'offers': { '@type': 'Offer', 'price': 0, 'priceCurrency': 'EUR' },
  },
])

const faq = [
  {
    q: 'Combien de temps pour recharger une voiture électrique sur une prise classique ?',
    a: 'Sur une prise domestique limitée à environ 2,3 kW, comptez près de 18 heures pour recharger 60 % d\'une batterie de 60 kWh. C\'est une solution de dépannage, déconseillée au quotidien car la prise et le circuit chauffent sur de longues durées.',
  },
  {
    q: 'Une borne 22 kW recharge-t-elle toujours plus vite ?',
    a: 'Non : la puissance est limitée par le chargeur embarqué du véhicule. Une voiture équipée d\'un chargeur 7,4 kW ne chargera pas plus vite sur une borne 22 kW. Il faut aussi disposer d\'un abonnement et d\'une installation triphasés.',
  },
  {
    q: 'Quelle borne choisir pour une maison ?',
    a: 'Pour la plupart des foyers, une borne 7,4 kW en monophasé permet de récupérer l\'autonomie d\'une journée en une nuit. Une étude de votre tableau et de votre abonnement permet de valider la solution la plus adaptée.',
  },
]
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Outil gratuit"
      title="Calculateur de temps de recharge à domicile"
      lead="Prise classique, prise renforcée Green'Up ou borne : estimez en un instant le temps de recharge de votre voiture électrique et l'autonomie récupérée en une nuit."
      :breadcrumbs="[{ label: 'Calculateur de recharge' }]"
    />

    <section class="bg-blueprint-light bg-ink-50 py-12 lg:py-16">
      <div class="container-site">
        <RechargeCalculator />
        <div class="mt-8 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
          <NuxtLink to="/services/borne-de-recharge" class="btn btn-dark">
            Installation de borne IRVE
          </NuxtLink>
          <a :href="telHref" class="btn border border-ink-200 bg-white text-ink-800 hover:border-brand-400">
            <Icon name="lucide:phone" class="size-4" /> Demander conseil
          </a>
        </div>
      </div>
    </section>

    <section class="container-site max-w-3xl py-16 lg:py-20">
      <h2 class="mb-8 text-2xl font-bold sm:text-3xl">
        Questions fréquentes sur la recharge
      </h2>
      <FaqList :items="faq" />
    </section>

    <CtaBand title="Envie de recharger plus vite à la maison ?" text="Installateur qualifié IRVE à Givet : étude de votre installation, pose de borne ou de prise Green'Up, devis gratuit." />
  </div>
</template>
