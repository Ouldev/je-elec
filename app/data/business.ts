/**
 * Source unique de vérité pour les informations de l'entreprise (NAP).
 * ⚠️ Le Nom / l'Adresse / le Téléphone doivent être STRICTEMENT identiques
 * à ceux de la fiche Google Business Profile, Facebook, PagesJaunes, etc.
 */
export const business = {
  name: 'JE ELEC',
  tagline: 'Votre électricien de confiance',
  owner: 'Jordan Englebert',
  url: 'https://je-elec.fr',
  phone: {
    display: '06 71 76 87 79',
    e164: '+33671768779',
  },
  email: 'jeelec08@gmail.com',
  address: {
    // TODO: à confirmer avec Jordan (adresse issue d'un annuaire en ligne)
    street: '40 Rue des Écoles',
    postalCode: '08600',
    city: 'Fromelennes',
  },
  geo: { lat: 50.1247, lng: 4.8617 },
  // TODO: horaires à confirmer (annuaire : 8h – 18h)
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      label: 'Lundi – Vendredi',
      opens: '08:00',
      closes: '18:00',
    },
  ],
  socials: {
    facebook: 'https://www.facebook.com/p/JE-ELEC-61560697881415/',
    instagram: 'https://www.instagram.com/je_elec_/',
    // TODO: coller l'URL de la fiche Google Business Profile une fois créée/revendiquée
    google: '',
  },
  // TODO: lien "Laisser un avis" de la fiche Google (Profil > Demander des avis)
  googleReviewUrl: '',
  // TODO: compléter pour les mentions légales
  legal: {
    siret: '',
    status: 'Entreprise individuelle',
    insurer: '', // assureur décennale
    insuranceArea: 'France',
  },
  areaServed: [
    { name: 'Givet', postalCode: '08600', main: true },
    { name: 'Fromelennes', postalCode: '08600', main: true },
    { name: 'Rancennes', postalCode: '08600' },
    { name: 'Charnois', postalCode: '08600' },
    { name: 'Foisches', postalCode: '08600' },
    { name: 'Chooz', postalCode: '08600' },
    { name: 'Ham-sur-Meuse', postalCode: '08600' },
    { name: 'Aubrives', postalCode: '08320' },
    { name: 'Vireux-Molhain', postalCode: '08320' },
    { name: 'Vireux-Wallerand', postalCode: '08320' },
    { name: 'Hargnies', postalCode: '08170' },
    { name: 'Haybes', postalCode: '08170' },
    { name: 'Fumay', postalCode: '08170' },
    { name: 'Montigny-sur-Meuse', postalCode: '08170' },
    { name: 'Landrichamps', postalCode: '08600' },
  ],
} as const

export const telHref = `tel:${business.phone.e164}`
export const mailHref = `mailto:${business.email}`
