<script setup lang="ts">
import { business, telHref } from '~/data/business'
import { services } from '~/data/services'

useSeoMeta({
  title: 'Zone d\'intervention : Givet, Fromelennes, Fumay, Vireux…',
  description:
    'JE ELEC intervient à Givet, Fromelennes, Chooz, Vireux, Aubrives, Haybes, Fumay et dans toute la Pointe des Ardennes (08) pour vos travaux d\'électricité.',
})
defineOgImage('Page', { title: 'Zone d\'intervention', description: 'Givet, Fromelennes et toute la Pointe des Ardennes' })

const { trackCall } = useTracking()
const byPostalCode = computed(() => {
  const groups: Record<string, string[]> = {}
  for (const c of business.areaServed)
    (groups[c.postalCode] ??= []).push(c.name)
  return Object.entries(groups)
})
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Secteur 08"
      title="Électricien dans la Pointe des Ardennes"
      lead="Basé à Fromelennes, JE ELEC intervient rapidement à Givet et dans toutes les communes de la Pointe des Ardennes, le long de la vallée de la Meuse."
      :breadcrumbs="[{ label: 'Zone d\'intervention' }]"
    />

    <section class="container-site grid gap-14 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
      <div class="space-y-5 text-lg leading-relaxed text-ink-700">
        <h2 class="text-2xl font-bold sm:text-3xl">
          Un artisan de proximité, à Givet et alentours
        </h2>
        <p>
          Installé à Fromelennes, à quelques minutes de Givet, Jordan Englebert connaît parfaitement le bâti local :
          maisons de pierre bleue de la vallée, pavillons des années 70 à rénover, constructions neuves et locaux commerciaux.
        </p>
        <p>
          Cette proximité permet des délais d'intervention courts pour les dépannages et un suivi de chantier rigoureux pour vos projets de
          rénovation, de mise aux normes ou d'installation de borne de recharge.
        </p>
        <p>
          Votre commune n'apparaît pas dans la liste ? Appelez-nous : nous intervenons aussi plus largement dans le nord des Ardennes selon les chantiers.
        </p>
        <a :href="telHref" class="btn btn-primary" @click="trackCall('zone')">
          <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
        </a>
      </div>

      <ZoneNetwork />
    </section>

    <section class="container-site pb-16 lg:pb-24">
      <h2 class="text-2xl font-bold sm:text-3xl">
        Communes desservies
      </h2>
      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="[cp, cities] in byPostalCode" :key="cp" class="rounded-2xl border border-ink-200 p-6">
          <h3 class="font-mono text-sm font-semibold text-brand-600">
            {{ cp }}
          </h3>
          <ul class="mt-3 space-y-1.5 text-ink-700">
            <li v-for="name in cities" :key="name" class="flex items-center gap-2">
              <span class="size-1.5 rotate-45 bg-brand-400" />{{ name }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="bg-ink-50 py-16 lg:py-20">
      <div class="container-site">
        <h2 class="text-2xl font-bold sm:text-3xl">
          Nos prestations dans tout le secteur
        </h2>
        <ul class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="s in services" :key="s.slug">
            <NuxtLink :to="`/services/${s.slug}`" class="flex items-center gap-3 rounded-xl bg-white p-4 font-medium text-ink-800 ring-1 ring-ink-200 hover:ring-brand-400">
              <Icon :name="s.icon" class="size-5 text-brand-500" /> {{ s.name }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
