# je-elec.fr

Site vitrine de **JE ELEC** – électricien à Givet / Fromelennes (08).

Stack : Nuxt 4.7 · Tailwind CSS v4 · Nuxt SEO v6 (sitemap, robots, schema.org, OG images, llms.txt) · Vue Bits · nuxt-gtag · @nuxt/fonts · @nuxt/icon.

## Développement

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm generate   # site statique dans .output/public
```

Variables d'environnement : voir `.env.example`.

| Variable | Rôle |
| --- | --- |
| `NUXT_PUBLIC_GTAG_ID` | ID GA4. gtag.js n'est chargé **qu'après** consentement. |
| `NUXT_PUBLIC_WEB3FORMS_KEY` | Clé Web3Forms du formulaire. Sans clé : ouverture du client mail pré-rempli. |

## Où modifier le contenu

- `app/data/business.ts` – coordonnées (NAP), horaires, réseaux, communes desservies, infos légales
- `app/data/services.ts` – les pages services (textes, FAQ, meta, maillage interne)
- `app/components/OgImage/Page.takumi.vue` – gabarit des images de partage

## Déploiement

Site 100 % statique (`pnpm generate`) : Netlify, Vercel, Cloudflare Pages, OVH… Publier `.output/public`.

## À compléter avant la mise en ligne

- [ ] Confirmer l'adresse et les horaires (`business.ts`)
- [ ] SIRET, assureur décennale, hébergeur, médiateur (`business.ts` + `pages/mentions-legales.vue`)
- [ ] Vérifier la qualification IRVE / Qualifelec (mentionnée sur le site)
- [ ] URL de la fiche Google Business Profile + lien « laisser un avis »
- [ ] Clé Web3Forms et ID GA4 dans les variables d'environnement de l'hébergeur
- [ ] Photos de chantiers réelles (fortement recommandé pour le SEO et la conversion)
- [ ] Déclarer le site dans Google Search Console et soumettre `/sitemap.xml`
