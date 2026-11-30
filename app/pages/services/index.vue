<script setup lang="ts">
import { business } from '~/data/business'
import { services } from '~/data/services'

useSeoMeta({
  title: 'Nos services d\'électricité à Givet et dans les Ardennes',
  description:
    'Dépannage, installation, rénovation, mise aux normes, tableau électrique, borne IRVE, climatisation réversible, domotique, alarme : toutes les prestations de JE ELEC.',
})
defineOgImage('Page', { title: 'Nos services d\'électricité', description: 'Particuliers & professionnels – Pointe des Ardennes' })

useSchemaOrg([
  {
    '@type': 'ItemList',
    'name': 'Services JE ELEC',
    'itemListElement': services.map((s, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'name': s.name,
      'url': `${business.url}/services/${s.slug}`,
    })),
  },
])
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Nos prestations"
      title="Nos services d'électricité générale"
      lead="De la simple prise au chantier complet, JE ELEC intervient pour tous vos travaux électriques à Givet, Fromelennes et dans la Pointe des Ardennes."
      :breadcrumbs="[{ label: 'Services' }]"
    />
    <section class="bg-ink-900 py-16 lg:py-24">
      <div class="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ServiceCard v-for="s in services" :key="s.slug" :service="s" heading-level="h2" />
      </div>
    </section>
    <CtaBand />
  </div>
</template>
