import tailwindcss from '@tailwindcss/vite'
import { business } from './app/data/business'
import { services } from './app/data/services'

export default defineNuxtConfig({
  compatibilityDate: '2026-11-30',
  devtools: { enabled: true },

  modules: ['@nuxtjs/seo', '@nuxt/fonts', '@nuxt/icon', 'nuxt-gtag', 'reka-ui/nuxt'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [{ name: 'theme-color', content: '#1c1d20' }],
    },
  },

  // ---------------------------------------------------------------------------
  // Nuxt SEO
  // ---------------------------------------------------------------------------
  site: {
    url: business.url,
    name: business.name,
    description:
      'JE ELEC, électricien à Givet et Fromelennes (08) : installation, rénovation, mise aux normes, dépannage, bornes de recharge IRVE, climatisation, domotique. Devis gratuit.',
    defaultLocale: 'fr-FR',
    separator: '–',
  },

  schemaOrg: {
    identity: {
      'type': 'LocalBusiness',
      '@type': 'Electrician',
      'name': business.name,
      'legalName': business.name,
      'url': business.url,
      'logo': '/logo-je-elec.png',
      'image': '/logo-je-elec.png',
      'telephone': business.phone.e164,
      'email': business.email,
      'priceRange': '€€',
      'founder': { '@type': 'Person', 'name': business.owner },
      'address': {
        streetAddress: business.address.street,
        postalCode: business.address.postalCode,
        addressLocality: business.address.city,
        addressRegion: 'Ardennes',
        addressCountry: 'FR',
      },
      'geo': { '@type': 'GeoCoordinates', 'latitude': business.geo.lat, 'longitude': business.geo.lng },
      'openingHoursSpecification': business.openingHours.map(h => ({
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
      'areaServed': business.areaServed.map(c => ({ '@type': 'City', 'name': c.name })),
      'sameAs': Object.values(business.socials).filter(Boolean),
    },
  },

  ogImage: {
    // Site 100 % statique : les images OG sont générées au prerender.
    zeroRuntime: true,
    defaults: { height: 630 },
  },

  sitemap: {
    // Les pages dynamiques /services/[slug] sont déclarées ici pour être sûres d'être crawlées.
    urls: services.map(s => `/services/${s.slug}`),
  },

  // Inutile pour un site vitrine statique.
  skewProtection: false,

  // ---------------------------------------------------------------------------
  // Fonts / Icons
  // ---------------------------------------------------------------------------
  fonts: {
    families: [
      { name: 'Outfit', provider: 'google', weights: [500, 600, 700, 800], global: true },
      { name: 'Inter', provider: 'google', weights: [400, 500, 600] },
    ],
    defaults: { subsets: ['latin', 'latin-ext'] },
  },

  icon: {
    mode: 'svg',
    serverBundle: { collections: ['lucide', 'simple-icons'] },
    clientBundle: { scan: true },
  },

  // ---------------------------------------------------------------------------
  // Google Analytics 4 — chargé uniquement après consentement (CNIL)
  // ---------------------------------------------------------------------------
  gtag: {
    enabled: true,
    initMode: 'manual',
    id: '', // surchargé par NUXT_PUBLIC_GTAG_ID
    config: { anonymize_ip: true },
  },

  runtimeConfig: {
    public: {
      // Clé publique Web3Forms (https://web3forms.com) pour le formulaire de contact.
      web3formsKey: '',
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/robots.txt'],
    },
  },
})
