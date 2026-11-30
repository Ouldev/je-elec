export const tools = [
  {
    to: '/diagnostic-electrique',
    icon: 'lucide:gauge',
    title: 'Diagnostic électrique express',
    text: '6 questions pour savoir si votre installation est sûre. Résultat immédiat et conseils.',
    cta: 'Faire le diagnostic',
    services: ['mise-aux-normes-electriques', 'renovation-electrique', 'depannage-electrique', 'tableau-electrique'],
  },
  {
    to: '/calculateur-temps-recharge',
    icon: 'lucide:timer',
    title: 'Calculateur de temps de recharge',
    text: 'Prise, Green\'Up ou borne : combien de temps pour recharger votre voiture électrique ?',
    cta: 'Calculer',
    services: ['borne-de-recharge', 'installation-electrique'],
  },
] as const

export const toolForService = (slug: string) => tools.find(t => (t.services as readonly string[]).includes(slug))
