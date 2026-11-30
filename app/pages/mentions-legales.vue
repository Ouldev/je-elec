<script setup lang="ts">
import { business } from '~/data/business'

useSeoMeta({
  title: 'Mentions légales',
  description: 'Mentions légales du site je-elec.fr, édité par JE ELEC, entreprise d\'électricité générale à Fromelennes (08).',
})
defineOgImage('Page', { title: 'Mentions légales', description: 'JE ELEC – électricité générale à Fromelennes (08)' })
</script>

<template>
  <div>
    <PageHeader title="Mentions légales" :breadcrumbs="[{ label: 'Mentions légales' }]" />
    <section class="container-site max-w-3xl space-y-8 py-16 leading-relaxed text-ink-700">
      <div>
        <h2 class="text-xl font-bold">
          Éditeur du site
        </h2>
        <p class="mt-3">
          {{ business.name }} – {{ business.legal.status }}<br>
          Dirigeant et directeur de la publication : {{ business.owner }}<br>
          {{ business.address.street }}, {{ business.address.postalCode }} {{ business.address.city }}<br>
          Téléphone : {{ business.phone.display }} – E-mail : {{ business.email }}<br>
          SIRET : {{ business.legal.siret || 'à compléter' }}
        </p>
      </div>
      <div>
        <h2 class="text-xl font-bold">
          Assurance professionnelle
        </h2>
        <p class="mt-3">
          Assurance responsabilité civile décennale : {{ business.legal.insurer || 'à compléter' }}. Couverture géographique : {{ business.legal.insuranceArea }}.
        </p>
      </div>
      <div>
        <h2 class="text-xl font-bold">
          Hébergement
        </h2>
        <p class="mt-3">
          <!-- TODO: renseigner l'hébergeur (nom, adresse, téléphone) -->
          Hébergeur : à compléter.
        </p>
      </div>
      <div>
        <h2 class="text-xl font-bold">
          Propriété intellectuelle
        </h2>
        <p class="mt-3">
          L'ensemble des contenus de ce site (textes, logo, images) est la propriété de {{ business.name }}, sauf mention contraire. Toute reproduction sans autorisation est interdite.
        </p>
      </div>
      <div>
        <h2 class="text-xl font-bold">
          Médiation de la consommation
        </h2>
        <p class="mt-3">
          Conformément à l'article L.612-1 du Code de la consommation, le client consommateur peut recourir gratuitement à un médiateur de la consommation.
          Coordonnées du médiateur : à compléter.
        </p>
      </div>
    </section>
  </div>
</template>
