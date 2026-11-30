<script setup lang="ts">
import { business } from '~/data/business'

useSeoMeta({
  title: 'Politique de confidentialité et cookies',
  description: 'Comment JE ELEC traite vos données personnelles et utilise les cookies sur le site je-elec.fr.',
})
defineOgImage('Page', { title: 'Politique de confidentialité', description: 'Vos données et les cookies sur je-elec.fr' })

const { open } = useConsent()
</script>

<template>
  <div>
    <PageHeader title="Politique de confidentialité" :breadcrumbs="[{ label: 'Confidentialité' }]" />
    <section class="container-site max-w-3xl space-y-8 py-16 leading-relaxed text-ink-700">
      <div>
        <h2 class="text-xl font-bold">
          Responsable du traitement
        </h2>
        <p class="mt-3">
          {{ business.name }} – {{ business.owner }}, {{ business.address.street }}, {{ business.address.postalCode }} {{ business.address.city }} – {{ business.email }}.
        </p>
      </div>
      <div>
        <h2 class="text-xl font-bold">
          Formulaire de contact
        </h2>
        <p class="mt-3">
          Les informations saisies (nom, téléphone, e-mail, commune, message) sont utilisées uniquement pour répondre à votre demande et établir un devis.
          Elles sont transmises par e-mail via le service Web3Forms et conservées au maximum 3 ans après le dernier contact. Elles ne sont jamais revendues.
        </p>
      </div>
      <div>
        <h2 class="text-xl font-bold">
          Cookies et mesure d'audience
        </h2>
        <p class="mt-3">
          Avec votre accord, ce site utilise Google Analytics 4 pour mesurer sa fréquentation (pages vues, clics sur le téléphone, demandes de devis).
          Aucun script Google n'est chargé tant que vous n'avez pas accepté. Vous pouvez modifier votre choix à tout moment.
        </p>
        <button type="button" class="btn btn-dark mt-4 !py-2.5" @click="open">
          Gérer mes préférences
        </button>
        <p class="mt-4">
          Les liens vers Facebook et Instagram sont de simples liens : aucun script ni cookie de Meta n'est chargé sur ce site.
        </p>
      </div>
      <div>
        <h2 class="text-xl font-bold">
          Vos droits
        </h2>
        <p class="mt-3">
          Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition sur vos données.
          Pour l'exercer, écrivez à {{ business.email }}. Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).
        </p>
      </div>
    </section>
  </div>
</template>
