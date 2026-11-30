<script setup lang="ts">
import { business, mailHref, telHref } from '~/data/business'
import { services } from '~/data/services'
import { tools } from '~/data/tools'

useSeoMeta({
  title: 'Électricien à Givet et Fromelennes (08) – Devis gratuit',
  description:
    'JE ELEC, électricien à Givet et Fromelennes : installation, rénovation, mise aux normes, dépannage, bornes IRVE, climatisation. Devis gratuit.',
})

defineOgImage('Page', {
  title: 'Votre électricien de confiance à Givet',
  description: 'Installation · Rénovation · Dépannage · Bornes IRVE',
})

useSchemaOrg([
  {
    '@type': 'ItemList',
    'name': 'Prestations JE ELEC',
    'itemListElement': services.map((s, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'name': s.name,
      'url': `${business.url}/services/${s.slug}`,
    })),
  },
])

const { trackCall, trackEmail } = useTracking()
const lit = usePower()

// Préremplissage du formulaire depuis les liens « Devis » des pages services / du diagnostic
const route = useRoute()
const defaultService = computed(() => (typeof route.query.service === 'string' ? route.query.service : undefined))
const defaultMessage = computed(() => (typeof route.query.message === 'string' ? route.query.message.slice(0, 2000) : undefined))

// Ordre : haut, gauche, droite, bas — disposition du logo
const reasons: [Tile, Tile, Tile, Tile] = [
  { icon: 'lucide:lightbulb', title: 'Devis gratuit', text: 'Clair, détaillé, sans engagement' },
  { icon: 'lucide:shield-check', title: 'Garantie décennale', text: 'Vos travaux couverts' },
  { icon: 'lucide:battery-charging', title: 'Qualifié IRVE', text: 'Bornes de recharge' },
  { icon: 'lucide:map-pin', title: 'Artisan local', text: 'Basé à Fromelennes' },
]
interface Tile { icon: string, title: string, text: string }

const faq = [
  {
    q: 'Dans quel secteur intervenez-vous ?',
    a: `Givet, Fromelennes et toute la Pointe des Ardennes : ${business.areaServed.slice(2, 11).map(c => c.name).join(', ')}…`,
  },
  {
    q: 'Le devis est-il vraiment gratuit ?',
    a: 'Oui. Après un échange par téléphone et, si besoin, une visite sur place, vous recevez un devis détaillé, gratuit et sans engagement.',
  },
  {
    q: 'Travaillez-vous pour les professionnels ?',
    a: 'Oui : maisons, appartements, commerces, bureaux et locaux tertiaires, en neuf comme en rénovation.',
  },
  {
    q: 'Comment vous joindre rapidement ?',
    a: `Par téléphone au ${business.phone.display}, via le formulaire ci-dessous ou par e-mail à ${business.email}.`,
  },
]
</script>

<template>
  <div>
    <!-- ═══ HERO ═══ -->
    <section class="relative isolate overflow-hidden bg-ink-950 text-white">
      <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_0%,rgba(248,185,35,0.20),transparent_55%)]" aria-hidden="true" />
      <div class="bg-blueprint pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_20%,black_30%,transparent_80%)]" aria-hidden="true" />

      <div class="container-site grid items-center gap-10 pt-12 pb-2 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:pt-16">
        <div>
          <p class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm">
            <span class="size-2 rotate-45 rounded-[2px] bg-brand-400" />
            <VuebitsShinyText text="Électricité générale · Pointe des Ardennes" color="#d5d6d9" shine-color="#f8b923" :speed="3" />
          </p>
          <h1 class="mt-5 text-4xl leading-[1.05] font-extrabold !text-white sm:text-5xl">
            Votre électricien de confiance à <span class="text-brand-400">Givet</span> et Fromelennes
          </h1>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg">
            Installation, rénovation, mise aux normes, dépannage et bornes de recharge, pour les particuliers comme pour les pros.
          </p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row">
            <a :href="telHref" class="btn btn-primary" @click="trackCall('hero')">
              <Icon name="lucide:phone" class="size-5" /> {{ business.phone.display }}
            </a>
            <AnchorLink to="#contact" class="btn btn-ghost">
              Devis gratuit <Icon name="lucide:arrow-down" class="size-4" />
            </AnchorLink>
          </div>
          <ul class="mt-6 flex flex-wrap gap-2 lg:hidden">
            <li v-for="r in reasons" :key="r.title" class="flex items-center gap-1.5 rounded-full bg-white/5 py-1 pr-3 pl-1.5 text-xs font-medium text-ink-200 ring-1 ring-white/10">
              <DiamondIcon :icon="r.icon" tone="glass" size="sm" /> {{ r.title }}
            </li>
          </ul>
        </div>

        <DiamondCluster :items="reasons" :lit="lit" class="hidden lg:block" />
      </div>

      <!-- Mini-jeu : schéma électrique interactif -->
      <div class="container-site pt-6 pb-8 lg:pb-10">
        <HeroSchematic />
      </div>
    </section>

    <!-- ═══ SERVICES ═══ -->
    <section id="services" class="bg-blueprint bg-ink-900 py-16 lg:py-24" aria-labelledby="services-title">
      <div class="container-site">
        <div class="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-14">
          <div>
            <p class="eyebrow !text-brand-400">
              Nos prestations
            </p>
            <h2 id="services-title" class="mt-3 text-3xl font-bold !text-white sm:text-4xl">
              Électricien à Givet : {{ services.length }} prestations, un seul interlocuteur
            </h2>
          </div>
          <p class="text-ink-300">
            Électricité générale, bornes de recharge, climatisation, domotique, sécurité.
            Enclenchez un disjoncteur pour découvrir la prestation.
          </p>
        </div>
        <ElectricPanel class="mx-auto mt-12 w-full lg:w-fit" />
      </div>
    </section>

    <!-- ═══ ZONE ═══ -->
    <section id="zone" class="bg-blueprint-light bg-ink-50 py-16 lg:py-24" aria-labelledby="zone-title">
      <div class="container-site grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="eyebrow">
            L'entreprise · Zone d'intervention
          </p>
          <h2 id="zone-title" class="mt-3 text-3xl font-bold sm:text-4xl">
            Un artisan local, de Givet à Fumay
          </h2>
          <p class="mt-5 leading-relaxed text-ink-600">
            JE ELEC, c'est <strong class="font-semibold text-ink-900">Jordan Englebert</strong>, électricien installé à Fromelennes.
            Résidentiel ou tertiaire, même exigence : sécurité, efficacité énergétique et conformité NF C 15-100, avec un seul interlocuteur du devis à la mise en service.
          </p>
          <p class="mt-4 leading-relaxed text-ink-600">
            {{ business.areaServed.length }} communes desservies le long de la Meuse. La vôtre n'y est pas ? Appelez, nous intervenons aussi plus largement dans le nord des Ardennes.
          </p>
          <a :href="telHref" class="btn btn-dark mt-7" @click="trackCall('zone')">
            <Icon name="lucide:phone" class="size-4" /> {{ business.phone.display }}
          </a>
        </div>
        <ZoneNetwork />
      </div>
    </section>

    <!-- ═══ RÉALISATIONS + OUTILS ═══ -->
    <section id="outils" class="py-16 lg:py-24" aria-labelledby="tools-title">
      <div class="container-site grid gap-12 lg:grid-cols-2">
        <div>
          <p class="eyebrow">
            Outils gratuits
          </p>
          <h2 id="tools-title" class="mt-3 text-3xl font-bold sm:text-4xl">
            Diagnostic électrique et temps de recharge gratuits
          </h2>
          <div class="mt-8 grid gap-4">
            <ToolCard v-for="t in tools" :key="t.to" :tool="t" />
          </div>
        </div>
        <div id="realisations">
          <p class="eyebrow">
            Réalisations
          </p>
          <h2 class="mt-3 text-3xl font-bold sm:text-4xl">
            Nos chantiers en images
          </h2>
          <SocialCards class="mt-8" />
        </div>
      </div>
    </section>

    <!-- ═══ FAQ ═══ -->
    <section id="faq" class="bg-ink-50 py-16 lg:py-24" aria-labelledby="faq-title">
      <div class="container-site max-w-3xl">
        <p class="eyebrow">
          Questions fréquentes
        </p>
        <h2 id="faq-title" class="mt-3 mb-10 text-3xl font-bold sm:text-4xl">
          Vos questions, nos réponses
        </h2>
        <FaqList :items="faq" />
      </div>
    </section>

    <!-- ═══ CONTACT ═══ -->
    <section id="contact" class="relative isolate overflow-hidden bg-ink-950 py-16 text-white lg:py-24" aria-labelledby="contact-title">
      <div class="bg-blueprint pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div class="container-site grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p class="eyebrow !text-brand-400">
            Contact
          </p>
          <h2 id="contact-title" class="mt-3 text-3xl font-bold !text-white sm:text-4xl">
            Demandez votre devis gratuit
          </h2>
          <p class="mt-4 text-ink-300">
            Décrivez votre projet ou votre panne, Jordan vous rappelle rapidement. Urgence ? Appelez directement.
          </p>
          <div class="mt-8 space-y-3">
            <a :href="telHref" class="flex items-center gap-4 rounded-2xl bg-brand-400 p-5 text-ink-950 transition-colors hover:bg-brand-300" @click="trackCall('contact_section')">
              <Icon name="lucide:phone" class="size-6" />
              <span>
                <span class="block text-sm font-medium">Appel direct</span>
                <span class="block font-display text-2xl font-bold">{{ business.phone.display }}</span>
              </span>
            </a>
            <a :href="mailHref" class="flex items-center gap-4 rounded-2xl p-5 ring-1 ring-white/10 hover:ring-brand-400" @click="trackEmail('contact_section')">
              <Icon name="lucide:mail" class="size-5 text-brand-400" />
              <span class="font-medium break-all">{{ business.email }}</span>
            </a>
            <div class="flex items-start gap-4 rounded-2xl p-5 ring-1 ring-white/10">
              <Icon name="lucide:map-pin" class="mt-0.5 size-5 text-brand-400" />
              <address class="text-sm text-ink-300 not-italic">
                {{ business.address.street }}, {{ business.address.postalCode }} {{ business.address.city }}<br>
                <span v-for="h in business.openingHours" :key="h.label">{{ h.label }} : {{ h.opens.replace(':', 'h') }} – {{ h.closes.replace(':', 'h') }}</span>
              </address>
            </div>
          </div>
        </div>
        <ContactForm :default-service="defaultService" :default-message="defaultMessage" />
      </div>
    </section>
  </div>
</template>
