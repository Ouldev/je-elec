<script setup lang="ts">
import { business, telHref } from '~/data/business'
import { serviceBySlug, services } from '~/data/services'
import { toolForService } from '~/data/tools'

const route = useRoute()
const found = serviceBySlug(route.params.slug as string)

if (!found)
  throw createError({ statusCode: 404, statusMessage: 'Prestation introuvable', fatal: true })

const service = found!
const tool = toolForService(service.slug)
const related = service.related.map(serviceBySlug).filter(s => !!s)
const { trackCall } = useTracking()

const toc = [
  { id: 'prestation', label: 'La prestation' },
  { id: 'deroulement', label: 'Déroulement' },
  { id: 'faq', label: 'Questions fréquentes' },
]

const steps = [
  { t: 'Prise de contact', d: 'Vous appelez ou remplissez le formulaire en décrivant votre besoin.' },
  { t: 'Visite et devis gratuit', d: 'Si nécessaire, Jordan se déplace pour évaluer les travaux et vous remet un devis détaillé.' },
  { t: 'Réalisation des travaux', d: 'Intervention soignée, dans le respect des normes et de votre logement.' },
  { t: 'Contrôle et mise en service', d: 'Essais, vérification des protections et explications sur votre installation.' },
]

useSeoMeta({
  title: service.metaTitle,
  description: service.metaDescription,
})

defineOgImage('Page', { title: service.name, description: service.excerpt, tag: 'Givet · Pointe des Ardennes' })

useSchemaOrg([
  {
    '@type': 'Service',
    'name': service.name,
    'serviceType': service.name,
    'description': service.metaDescription,
    'url': `${business.url}/services/${service.slug}`,
    'provider': { '@id': `${business.url}/#identity` },
    'areaServed': business.areaServed.map(c => ({ '@type': 'City', 'name': c.name })),
  },
])
</script>

<template>
  <div>
    <PageHeader
      eyebrow="Électricien à Givet"
      :title="service.title"
      :lead="service.excerpt"
      :breadcrumbs="[{ label: 'Services', to: '/#services' }, { label: service.name }]"
    >
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a :href="telHref" class="btn btn-primary" @click="trackCall(`service_${service.slug}`)">
          <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
        </a>
        <NuxtLink :to="{ path: '/', hash: '#contact', query: { service: service.name } }" class="btn btn-ghost">
          Devis gratuit
        </NuxtLink>
      </div>
    </PageHeader>

    <div class="container-site grid gap-14 py-16 lg:grid-cols-[1fr_340px] lg:py-24">
      <article>
        <div class="space-y-5 text-lg leading-relaxed text-ink-700">
          <p v-for="(p, i) in service.intro" :key="i">
            {{ p }}
          </p>
        </div>

        <ToolCard v-if="tool" :tool="tool" class="mt-10" />

        <h2 id="prestation" class="mt-14 text-2xl font-bold sm:text-3xl">
          Ce que comprend la prestation
        </h2>
        <ul class="mt-8 grid gap-4 sm:grid-cols-2">
          <li v-for="f in service.features" :key="f.title" class="rounded-2xl border border-ink-200 bg-white p-6 transition-colors hover:border-brand-400">
            <h3 class="flex items-center gap-2 text-lg font-semibold">
              <DiamondIcon icon="lucide:check" tone="brand" size="sm" class="-ml-1" /> {{ f.title }}
            </h3>
            <p class="mt-2 text-ink-600">
              {{ f.text }}
            </p>
          </li>
        </ul>

        <h2 id="deroulement" class="mt-14 text-2xl font-bold sm:text-3xl">
          Comment se déroule une intervention ?
        </h2>
        <ProcessSteps :steps="steps" class="mt-8" />

        <h2 id="faq" class="mt-14 mb-8 text-2xl font-bold sm:text-3xl">
          Questions fréquentes
        </h2>
        <FaqList :items="service.faq" />
      </article>

      <aside class="flex flex-col gap-6">
        <nav aria-label="Autres services" class="rounded-2xl border border-ink-200 p-6">
          <p class="font-display font-semibold text-ink-900">
            Autres services
          </p>
          <ul class="mt-3 space-y-1">
            <li v-for="s in services.filter(x => x.slug !== service.slug)" :key="s.slug">
              <NuxtLink :to="`/services/${s.slug}`" class="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink-600 hover:bg-ink-50 hover:text-ink-900">
                <Icon :name="s.icon" class="size-4 text-brand-500" /> {{ s.name }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
        <div class="space-y-6 lg:sticky lg:top-28">
          <nav aria-label="Sur cette page" class="hidden rounded-2xl border border-ink-200 p-6 lg:block">
            <p class="font-display font-semibold text-ink-900">
              Sur cette page
            </p>
            <ul class="mt-3 space-y-1">
              <li v-for="a in toc" :key="a.id">
                <AnchorLink :to="`#${a.id}`" class="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink-600 hover:bg-ink-50 hover:text-ink-900">
                  <Icon name="lucide:chevron-right" class="size-4 text-brand-500" /> {{ a.label }}
                </AnchorLink>
              </li>
            </ul>
          </nav>
          <div class="rounded-2xl bg-ink-950 p-6 text-white">
            <p class="font-display text-xl font-semibold">
              Besoin d'un électricien ?
            </p>
            <ul class="mt-4 space-y-2 text-sm text-ink-200">
              <li v-for="h in service.highlights" :key="h" class="flex items-start gap-2">
                <Icon name="lucide:check" class="mt-0.5 size-4 shrink-0 text-brand-400" /> {{ h }}
              </li>
            </ul>
            <a :href="telHref" class="btn btn-primary mt-6 w-full" @click="trackCall(`sidebar_${service.slug}`)">
              <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
            </a>
            <NuxtLink :to="{ path: '/', hash: '#contact', query: { service: service.name } }" class="btn btn-ghost mt-3 w-full">
              Demander un devis
            </NuxtLink>
          </div>
        </div>
      </aside>
    </div>

    <section v-if="related.length" class="bg-ink-900 py-16 lg:py-20">
      <div class="container-site">
        <h2 class="text-2xl font-bold !text-white sm:text-3xl">
          Ces services peuvent aussi vous intéresser
        </h2>
        <div class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard v-for="s in related" :key="s.slug" :service="s" />
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>
