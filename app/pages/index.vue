<script setup lang="ts">
import { business, telHref } from '~/data/business'
import { services } from '~/data/services'

useSeoMeta({
  title: 'Électricien à Givet et Fromelennes (08) – Devis gratuit',
  description:
    'JE ELEC, électricien à Givet et Fromelennes : installation, rénovation, mise aux normes, dépannage, bornes de recharge IRVE, climatisation. Particuliers et pros. Devis gratuit.',
})

defineOgImage('Page', {
  title: 'Votre électricien de confiance à Givet',
  description: 'Installation · Rénovation · Dépannage · Bornes IRVE',
})

const { trackCall } = useTracking()

const quickServices = ['depannage-electrique', 'renovation-electrique', 'mise-aux-normes-electriques', 'tableau-electrique', 'borne-de-recharge', 'climatisation-reversible']
  .map(slug => services.find(s => s.slug === slug)!)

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
    a: `JE ELEC intervient à Givet, Fromelennes et dans toute la Pointe des Ardennes : ${business.areaServed.slice(2, 11).map(c => c.name).join(', ')}…`,
  },
  {
    q: 'Le devis est-il vraiment gratuit ?',
    a: 'Oui. Après un échange par téléphone et, si nécessaire, une visite sur place, vous recevez un devis détaillé gratuit et sans engagement.',
  },
  {
    q: 'Travaillez-vous pour les particuliers et les professionnels ?',
    a: 'Oui : maisons, appartements, commerces, bureaux et locaux tertiaires, en construction neuve comme en rénovation.',
  },
  {
    q: 'Comment vous contacter rapidement ?',
    a: `Le plus simple est d'appeler le ${business.phone.display}. Vous pouvez aussi remplir le formulaire de contact ou écrire à ${business.email}.`,
  },
]
</script>

<template>
  <div>
    <!-- HERO : compact, le contenu utile reste visible au-dessus de la ligne de flottaison -->
    <section class="relative isolate overflow-hidden bg-ink-950 text-white">
      <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_0%,rgba(248,185,35,0.20),transparent_55%)]" aria-hidden="true" />
      <div class="bg-blueprint pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_20%,black_30%,transparent_80%)]" aria-hidden="true" />

      <div class="container-site grid items-center gap-10 pt-12 pb-4 lg:grid-cols-[1.35fr_1fr] lg:gap-14 lg:pt-16">
        <div>
          <p class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm">
            <span class="size-2 rotate-45 rounded-[2px] bg-brand-400" />
            <VuebitsShinyText text="Électricité générale · Pointe des Ardennes" color="#d5d6d9" shine-color="#f8b923" :speed="3" />
          </p>
          <h1 class="mt-5 text-4xl leading-[1.05] font-extrabold !text-white sm:text-5xl">
            Votre électricien de confiance à <span class="text-brand-400">Givet</span> et Fromelennes
          </h1>
          <p class="mt-5 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg">
            Installation, rénovation, mise aux normes et dépannage : JE ELEC accompagne particuliers et professionnels
            pour une installation électrique sûre, économe et conforme.
          </p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row">
            <a :href="telHref" class="btn btn-primary" @click="trackCall('hero')">
              <Icon name="lucide:phone" class="size-5" /> Appeler le {{ business.phone.display }}
            </a>
            <NuxtLink to="/contact" class="btn btn-ghost">
              Devis gratuit <Icon name="lucide:arrow-right" class="size-4" />
            </NuxtLink>
          </div>
          <ul class="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-300">
            <li v-for="t in ['Devis gratuit', 'Assurance décennale', 'Qualifié IRVE', 'Particuliers & pros']" :key="t" class="flex items-center gap-2">
              <Icon name="lucide:check" class="size-4 text-brand-400" /> {{ t }}
            </li>
          </ul>
        </div>

        <!-- Accès rapide : remplace le grand visuel, utile dès le premier écran -->
        <nav aria-label="Accès rapide aux prestations" class="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:p-6">
          <p class="font-display text-lg font-semibold text-white">
            Que pouvons-nous faire pour vous ?
          </p>
          <ul class="mt-4 grid grid-cols-2 gap-2">
            <li v-for="s in quickServices" :key="s.slug">
              <NuxtLink
                :to="`/services/${s.slug}`"
                class="group flex h-full items-center gap-2 rounded-xl bg-white/5 py-2 pr-3 pl-1.5 text-sm font-medium text-ink-100 ring-1 ring-white/5 transition-colors hover:bg-white/10 hover:text-white hover:ring-brand-400/40"
              >
                <DiamondIcon :icon="s.icon" tone="glass" size="md" class="transition-transform group-hover:scale-110" />
                {{ s.name }}
              </NuxtLink>
            </li>
          </ul>
          <AnchorLink to="#services" class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 hover:text-brand-300">
            Toutes nos prestations <Icon name="lucide:arrow-down" class="size-4" />
          </AnchorLink>
        </nav>
      </div>
      <!-- Fil conducteur : tracé au chargement -->
      <div class="container-site pb-8 lg:pb-10">
        <SchematicLine theme="dark" immediate />
      </div>
    </section>

    <!-- SERVICES -->
    <section id="services" class="bg-blueprint bg-ink-900 py-16 lg:py-24" aria-labelledby="services-title">
      <div class="container-site">
        <div class="max-w-2xl">
          <p class="eyebrow !text-brand-400">
            Nos prestations
          </p>
          <h2 id="services-title" class="mt-3 text-3xl font-bold !text-white sm:text-4xl">
            Tous vos travaux d'électricité, du dépannage à la maison connectée
          </h2>
          <p class="mt-4 text-ink-300">
            Un seul interlocuteur pour l'électricité générale, les bornes de recharge, la climatisation réversible, la domotique et la sécurité.
          </p>
        </div>
        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard v-for="s in services.slice(0, 9)" :key="s.slug" :service="s" />
        </div>
        <div class="mt-10 text-center">
          <NuxtLink to="/services" class="btn btn-ghost">
            Voir toutes les prestations <Icon name="lucide:arrow-right" class="size-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- POURQUOI -->
    <section class="py-20 lg:py-28" aria-labelledby="why-title">
      <div class="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="eyebrow">
            Pourquoi JE ELEC
          </p>
          <h2 id="why-title" class="mt-3 text-3xl font-bold sm:text-4xl">
            Un artisan électricien local, sérieux et à l'écoute
          </h2>
          <p class="mt-5 leading-relaxed text-ink-600">
            Basée à Fromelennes, à deux pas de Givet, l'entreprise JE ELEC est dirigée par Jordan Englebert, électricien passionné.
            Résidentiel ou tertiaire, chaque chantier est mené avec la même exigence : sécurité des personnes, efficacité énergétique
            et conformité de vos installations.
          </p>
          <p class="mt-4 leading-relaxed text-ink-600">
            Profitez d'une expertise locale, de tarifs compétitifs et d'un interlocuteur unique du devis à la mise en service.
          </p>
          <NuxtLink to="/a-propos" class="mt-7 inline-flex items-center gap-1 font-semibold text-ink-900 hover:text-brand-600">
            Découvrir l'entreprise <Icon name="lucide:arrow-right" class="size-4" />
          </NuxtLink>
        </div>
        <DiamondCluster :items="reasons" />
      </div>
    </section>

    <!-- ZONE -->
    <section id="zone" class="bg-blueprint-light bg-ink-50 py-20 lg:py-24" aria-labelledby="zone-title">
      <div class="container-site grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p class="eyebrow">
            Zone d'intervention
          </p>
          <h2 id="zone-title" class="mt-3 text-3xl font-bold sm:text-4xl">
            Électricien à Givet, Fromelennes et dans la Pointe des Ardennes
          </h2>
          <p class="mt-5 leading-relaxed text-ink-600">
            JE ELEC se déplace chez vous dans tout le nord des Ardennes (08), de Givet à Fumay en passant par la vallée de la Meuse.
          </p>
          <NuxtLink to="/zone-intervention" class="btn btn-dark mt-7">
            Voir la zone d'intervention
          </NuxtLink>
        </div>
        <ul class="flex flex-wrap gap-2.5">
          <li v-for="c in business.areaServed" :key="c.name" class="rounded-full border border-ink-200 bg-white flex items-center gap-1 px-4 py-2 text-sm font-medium text-ink-700" :class="{ 'border-brand-400! bg-brand-50! text-ink-900!': 'main' in c }">
            <Icon name="lucide:map-pin" class="size-3.5 align-[-2px] text-brand-500" />{{ c.name }}
          </li>
        </ul>
      </div>
    </section>

    <!-- RÉSEAUX -->
    <section id="realisations" class="py-20 lg:py-28" aria-labelledby="social-title">
      <div class="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p class="eyebrow">
            Réalisations
          </p>
          <h2 id="social-title" class="mt-3 text-3xl font-bold sm:text-4xl">
            Suivez nos chantiers sur Facebook et Instagram
          </h2>
          <p class="mt-5 leading-relaxed text-ink-600">
            Tableaux électriques, bornes de recharge, systèmes d'alarme, rénovations complètes : retrouvez nos dernières réalisations en images.
          </p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row">
            <a :href="business.socials.instagram" target="_blank" rel="noopener" class="btn btn-dark">
              <Icon name="simple-icons:instagram" class="size-4" /> @je_elec_
            </a>
            <a :href="business.socials.facebook" target="_blank" rel="noopener" class="btn border border-ink-200 text-ink-800 hover:bg-ink-50">
              <Icon name="simple-icons:facebook" class="size-4 text-[#1877f2]" /> Page Facebook
            </a>
          </div>
        </div>
        <FacebookFeed />
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="bg-ink-50 py-20 lg:py-24" aria-labelledby="faq-title">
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

    <CtaBand />
  </div>
</template>
