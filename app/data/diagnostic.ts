export interface DiagOption {
  label: string
  /** 0 = rassurant … 3 = risque élevé */
  risk: 0 | 1 | 2 | 3
}

export interface DiagQuestion {
  id: string
  icon: string
  question: string
  help: string
  options: DiagOption[]
  /** Conseil affiché si la réponse est à risque (≥ 2) */
  advice: string
  /** Service lié pour le maillage interne */
  service: string
}

export const diagnosticQuestions: DiagQuestion[] = [
  {
    id: 'age',
    icon: 'lucide:calendar-clock',
    question: 'De quand date votre installation électrique ?',
    help: 'En cas de doute, l\'âge du logement donne une bonne indication.',
    options: [
      { label: 'Moins de 15 ans', risk: 0 },
      { label: 'Entre 15 et 30 ans', risk: 1 },
      { label: 'Plus de 30 ans', risk: 3 },
      { label: 'Je ne sais pas', risk: 2 },
    ],
    advice: 'Une installation de plus de 30 ans n\'a pas été conçue pour les usages actuels (électroménager, chauffage, recharge). Un état des lieux complet est recommandé.',
    service: 'renovation-electrique',
  },
  {
    id: 'protection',
    icon: 'lucide:circuit-board',
    question: 'Qu\'y a-t-il dans votre tableau électrique ?',
    help: 'Ouvrez le capot du tableau (sans toucher aux bornes) et observez les protections.',
    options: [
      { label: 'Des disjoncteurs modernes (manettes)', risk: 0 },
      { label: 'Des fusibles à cartouche', risk: 2 },
      { label: 'Des fusibles à broches / en porcelaine', risk: 3 },
      { label: 'Je ne sais pas', risk: 2 },
    ],
    advice: 'Les fusibles anciens protègent mal contre les surcharges et sont souvent « réparés » avec un fil inadapté. Le remplacement du tableau est une priorité de sécurité.',
    service: 'tableau-electrique',
  },
  {
    id: 'differentiel',
    icon: 'lucide:shield-check',
    question: 'Avez-vous un interrupteur différentiel 30 mA ?',
    help: 'C\'est un module plus large, avec un bouton « T » (test) et la mention 30 mA.',
    options: [
      { label: 'Oui, et je l\'ai déjà testé', risk: 0 },
      { label: 'Oui, mais jamais testé', risk: 1 },
      { label: 'Non', risk: 3 },
      { label: 'Je ne sais pas', risk: 2 },
    ],
    advice: 'Le différentiel 30 mA est la protection principale contre l\'électrocution. Son absence est le point le plus urgent à corriger. Pensez aussi à appuyer sur « T » une fois par mois.',
    service: 'mise-aux-normes-electriques',
  },
  {
    id: 'terre',
    icon: 'lucide:plug',
    question: 'Vos prises ont-elles une broche de terre ?',
    help: 'La broche métallique ronde qui dépasse au centre de la prise.',
    options: [
      { label: 'Toutes', risk: 0 },
      { label: 'Quelques-unes n\'en ont pas', risk: 2 },
      { label: 'Beaucoup n\'en ont pas', risk: 3 },
    ],
    advice: 'Sans terre, un appareil défectueux peut mettre sa carcasse sous tension. La création ou la reprise de la prise de terre est indispensable.',
    service: 'mise-aux-normes-electriques',
  },
  {
    id: 'alertes',
    icon: 'lucide:triangle-alert',
    question: 'Avez-vous remarqué l\'un de ces signes ?',
    help: 'Choisissez le signe le plus important.',
    options: [
      { label: 'Aucun', risk: 0 },
      { label: 'Multiprises branchées en cascade', risk: 1 },
      { label: 'Un disjoncteur qui saute souvent', risk: 2 },
      { label: 'Prise ou interrupteur qui chauffe, odeur de brûlé', risk: 3 },
    ],
    advice: 'Échauffement, odeur ou disjonctions répétées signalent un défaut réel : surcharge, faux contact ou isolement dégradé. Faites intervenir un électricien sans attendre.',
    service: 'depannage-electrique',
  },
  {
    id: 'sdb',
    icon: 'lucide:droplets',
    question: 'Dans la salle de bain, où sont les prises ?',
    help: 'Pensez au sèche-cheveux, au rasoir, au chauffage d\'appoint…',
    options: [
      { label: 'À bonne distance de la baignoire / douche', risk: 0 },
      { label: 'Près de la baignoire ou de la douche', risk: 3 },
      { label: 'Je ne sais pas', risk: 1 },
    ],
    advice: 'Eau et électricité imposent des volumes de sécurité précis et une liaison équipotentielle. Une mise en conformité de la salle de bain est conseillée.',
    service: 'mise-aux-normes-electriques',
  },
]

export const DIAG_MAX = diagnosticQuestions.reduce((sum, q) => sum + Math.max(...q.options.map(o => o.risk)), 0)

export function diagnosticLevel(score: number) {
  const ratio = score / DIAG_MAX
  if (ratio < 0.2)
    return { key: 'ok', label: 'Installation plutôt rassurante', color: '#16a34a', text: 'Rien d\'alarmant d\'après vos réponses. Un contrôle tous les 10 ans reste une bonne habitude, surtout avant d\'ajouter un gros équipement (borne, climatisation).' } as const
  if (ratio < 0.5)
    return { key: 'warn', label: 'Quelques points à surveiller', color: '#f2a40b', text: 'Votre installation présente des points faibles. Ils ne sont pas forcément urgents, mais méritent l\'avis d\'un professionnel.' } as const
  return { key: 'danger', label: 'Mise en sécurité recommandée', color: '#dc2626', text: 'Plusieurs réponses indiquent un risque pour votre sécurité. Nous vous conseillons de faire contrôler votre installation rapidement.' } as const
}
