<script setup lang="ts">
import { diagnosticQuestions } from '~/data/diagnostic'

useSeoMeta({
  title: 'Diagnostic électrique gratuit en ligne : votre installation est-elle sûre ?',
  description:
    'Testez la sécurité de votre installation électrique en 6 questions : tableau, différentiel 30 mA, prise de terre, salle de bain. Résultat immédiat et conseils d\'un électricien de Givet.',
})
defineOgImage('Page', { title: 'Mon installation électrique est-elle sûre ?', description: 'Diagnostic express gratuit en 6 questions', tag: 'Outil gratuit' })

useSchemaOrg([
  {
    '@type': 'WebApplication',
    'name': 'Diagnostic électrique express',
    'applicationCategory': 'UtilitiesApplication',
    'operatingSystem': 'Tous',
    'isAccessibleForFree': true,
    'offers': { '@type': 'Offer', 'price': 0, 'priceCurrency': 'EUR' },
  },
])
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Outil gratuit"
      title="Votre installation électrique est-elle sûre ?"
      lead="6 questions simples, sans rien démonter, pour repérer les points de vigilance de votre installation. Résultat immédiat et conseils personnalisés."
      :breadcrumbs="[{ label: 'Diagnostic électrique' }]"
    />

    <section class="bg-blueprint-light bg-ink-50 py-12 lg:py-16">
      <div class="container-site max-w-3xl">
        <DiagnosticQuiz />
      </div>
    </section>

    <section class="container-site max-w-3xl py-16 lg:py-20">
      <h2 class="text-2xl font-bold sm:text-3xl">
        Les 6 points de contrôle d'une installation électrique
      </h2>
      <p class="mt-4 text-lg leading-relaxed text-ink-600">
        Ces questions reprennent les points essentiels vérifiés lors d'un diagnostic électrique. Ils concentrent l'essentiel des risques
        d'électrocution et d'incendie dans les logements anciens, très présents dans la Pointe des Ardennes.
      </p>
      <ol class="mt-10 space-y-8">
        <li v-for="(q, i) in diagnosticQuestions" :key="q.id" class="flex gap-5">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-ink-900 font-mono text-sm font-bold text-brand-400">{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <h3 class="text-lg font-semibold">
              {{ q.question }}
            </h3>
            <p class="mt-2 leading-relaxed text-ink-600">
              {{ q.advice }}
            </p>
            <NuxtLink :to="`/services/${q.service}`" class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
              En savoir plus <Icon name="lucide:arrow-right" class="size-3.5" />
            </NuxtLink>
          </div>
        </li>
      </ol>
    </section>

    <CtaBand title="Un doute sur votre installation ?" text="Jordan se déplace à Givet, Fromelennes et dans toute la Pointe des Ardennes pour un contrôle et un devis gratuit." />
  </div>
</template>
