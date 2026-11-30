<script setup lang="ts">
useSeoMeta({
  title: 'À propos de JE ELEC – Jordan Englebert, électricien',
  description:
    'JE ELEC est une entreprise d\'électricité générale dirigée par Jordan Englebert, basée à Fromelennes près de Givet. Sérieux, sécurité et expertise locale.',
})
defineOgImage('Page', { title: 'À propos de JE ELEC', description: 'Jordan Englebert, électricien à Fromelennes' })

const values = [
  { icon: 'lucide:shield-check', title: 'Sécurité', text: 'Chaque installation est pensée d\'abord pour protéger les personnes et les biens.' },
  { icon: 'lucide:zap', title: 'Efficacité énergétique', text: 'Des solutions qui réduisent durablement votre consommation.' },
  { icon: 'lucide:badge-check', title: 'Conformité', text: 'Des travaux réalisés selon la norme NF C 15-100 et les règles de l\'art.' },
  { icon: 'lucide:map-pin', title: 'Proximité', text: 'Un artisan local, joignable directement, qui connaît son secteur.' },
]
</script>

<template>
  <div>
    <PageHeader
      eyebrow="L'entreprise"
      title="JE ELEC, l'électricité générale en Pointe des Ardennes"
      lead="Une entreprise à taille humaine, un interlocuteur unique et une exigence de qualité sur chaque chantier."
      :breadcrumbs="[{ label: 'À propos' }]"
    />

    <section class="container-site grid gap-14 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24">
      <div class="space-y-5 text-lg leading-relaxed text-ink-700">
        <h2 class="text-2xl font-bold sm:text-3xl">
          Jordan Englebert, votre électricien
        </h2>
        <p>
          JE ELEC est une entreprise d'électricité générale dirigée par Jordan Englebert et basée à Fromelennes, aux portes de Givet.
          Elle accompagne particuliers et professionnels pour leurs installations, rénovations et dépannages électriques.
        </p>
        <p>
          Résidentiel ou tertiaire, la même promesse s'applique : garantir la sécurité, l'efficacité énergétique et la conformité de tous vos systèmes électriques.
          Au-delà de l'électricité générale, JE ELEC maîtrise les équipements d'aujourd'hui : bornes de recharge (qualification IRVE),
          climatisation réversible, domotique, alarmes et visiophonie.
        </p>
        <p>
          Profitez d'une expertise locale, de tarifs compétitifs et d'un devis gratuit pour tous vos besoins en électricité.
        </p>
      </div>
      <div class="flex items-center justify-center rounded-3xl bg-ink-950 p-10">
        <img src="/logo-je-elec.png" alt="Logo de l'entreprise JE ELEC" width="468" height="475" loading="lazy" class="w-full max-w-[280px]">
      </div>
    </section>

    <section class="bg-ink-50 py-16 lg:py-20">
      <div class="container-site">
        <h2 class="text-2xl font-bold sm:text-3xl">
          Nos engagements
        </h2>
        <ul class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="v in values" :key="v.title" class="rounded-2xl bg-white p-6 ring-1 ring-ink-200">
            <Icon :name="v.icon" class="size-7 text-brand-500" />
            <h3 class="mt-4 text-lg font-semibold">
              {{ v.title }}
            </h3>
            <p class="mt-1.5 text-sm text-ink-600">
              {{ v.text }}
            </p>
          </li>
        </ul>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
