<script setup lang="ts">
import { business, mailHref, telHref } from '~/data/business'
import { services } from '~/data/services'
import { tools } from '~/data/tools'

const { trackCall, trackEmail } = useTracking()
const year = new Date().getFullYear()
const { open: openConsent } = useConsent()
</script>

<template>
  <footer class="bg-ink-950 pb-24 text-ink-300 lg:pb-0">
    <div class="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
      <div class="lg:col-span-1">
        <NuxtLink to="/" class="flex items-center gap-3">
          <img src="/logo-96.webp" alt="Logo JE ELEC" width="44" height="45" loading="lazy" class="h-11 w-auto">
          <span class="font-display text-xl font-extrabold text-white">JE <span class="text-brand-400">ELEC</span></span>
        </NuxtLink>
        <p class="mt-4 text-sm leading-relaxed">
          Électricien à Givet et Fromelennes. Installation, rénovation, mise aux normes et dépannage pour particuliers et professionnels de la Pointe des Ardennes.
        </p>
        <div class="mt-5 flex gap-3">
          <a :href="business.socials.facebook" target="_blank" rel="noopener" class="inline-flex size-10 items-center justify-center rounded-full bg-white/5 text-white hover:bg-brand-400 hover:text-ink-950" aria-label="JE ELEC sur Facebook">
            <Icon name="simple-icons:facebook" class="size-4" />
          </a>
          <a :href="business.socials.instagram" target="_blank" rel="noopener" class="inline-flex size-10 items-center justify-center rounded-full bg-white/5 text-white hover:bg-brand-400 hover:text-ink-950" aria-label="JE ELEC sur Instagram">
            <Icon name="simple-icons:instagram" class="size-4" />
          </a>
          <a v-if="business.socials.google" :href="business.socials.google" target="_blank" rel="noopener" class="inline-flex size-10 items-center justify-center rounded-full bg-white/5 text-white hover:bg-brand-400 hover:text-ink-950" aria-label="JE ELEC sur Google">
            <Icon name="simple-icons:google" class="size-4" />
          </a>
        </div>
      </div>

      <div>
        <h2 class="font-display text-sm font-semibold tracking-wider text-white uppercase">
          Services
        </h2>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="s in services" :key="s.slug">
            <NuxtLink :to="`/services/${s.slug}`" class="hover:text-brand-400">{{ s.name }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="font-display text-sm font-semibold tracking-wider text-white uppercase">
          Zone d'intervention
        </h2>
        <p class="mt-4 text-sm leading-relaxed">
          {{ business.areaServed.slice(0, 8).map(c => c.name).join(', ') }} et toute la Pointe des Ardennes.
        </p>
        <NuxtLink to="/zone-intervention" class="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-400 hover:text-brand-300">
          Voir toutes les communes <Icon name="lucide:arrow-right" class="size-4" />
        </NuxtLink>
        <h2 class="mt-8 font-display text-sm font-semibold tracking-wider text-white uppercase">
          Outils gratuits
        </h2>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="t in tools" :key="t.to">
            <NuxtLink :to="t.to" class="hover:text-brand-400">{{ t.title }}</NuxtLink>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="font-display text-sm font-semibold tracking-wider text-white uppercase">
          Contact
        </h2>
        <address class="mt-4 space-y-3 text-sm not-italic">
          <a :href="telHref" class="flex items-center gap-3 hover:text-brand-400" @click="trackCall('footer')">
            <Icon name="lucide:phone" class="size-4 shrink-0 text-brand-400" /> {{ business.phone.display }}
          </a>
          <a :href="mailHref" class="flex items-center gap-3 hover:text-brand-400" @click="trackEmail('footer')">
            <Icon name="lucide:mail" class="size-4 shrink-0 text-brand-400" /> {{ business.email }}
          </a>
          <p class="flex items-start gap-3">
            <Icon name="lucide:map-pin" class="mt-0.5 size-4 shrink-0 text-brand-400" />
            <span>{{ business.address.street }}<br>{{ business.address.postalCode }} {{ business.address.city }}</span>
          </p>
          <p v-for="h in business.openingHours" :key="h.label" class="flex items-center gap-3">
            <Icon name="lucide:clock" class="size-4 shrink-0 text-brand-400" /> {{ h.label }} : {{ h.opens.replace(':', 'h') }} – {{ h.closes.replace(':', 'h') }}
          </p>
        </address>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-site flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} JE ELEC – Jordan Englebert. Tous droits réservés.</p>
        <ul class="flex flex-wrap gap-x-5 gap-y-2">
          <li><NuxtLink to="/mentions-legales" class="hover:text-white">Mentions légales</NuxtLink></li>
          <li><NuxtLink to="/confidentialite" class="hover:text-white">Confidentialité</NuxtLink></li>
          <li><button type="button" class="hover:text-white" @click="openConsent">Gérer les cookies</button></li>
          <li>
            <button type="button" class="inline-flex items-center gap-1 hover:text-white" @click="smoothScrollTo(0)">
              Haut de page <Icon name="lucide:arrow-up" class="size-3.5" />
            </button>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
