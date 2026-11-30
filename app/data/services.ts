export interface ServiceFaq {
  q: string
  a: string
}

export interface Service {
  slug: string
  /** Nom court (menus, cartes) */
  name: string
  /** Étiquette très courte (repérage du tableau électrique) */
  short: string
  /** H1 de la page */
  title: string
  /** <title> (≈ 50-60 caractères, sans le nom du site ajouté automatiquement) */
  metaTitle: string
  /** meta description (≈ 140-160 caractères) */
  metaDescription: string
  icon: string
  /** Résumé pour les cartes */
  excerpt: string
  intro: string[]
  features: { title: string, text: string }[]
  highlights: string[]
  faq: ServiceFaq[]
  /** Services liés (maillage interne) */
  related: string[]
}

export const services: Service[] = [
  {
    slug: 'depannage-electrique',
    name: 'Dépannage électrique',
    short: 'Dépannage',
    title: 'Dépannage électrique à Givet et dans la Pointe des Ardennes',
    metaTitle: 'Dépannage électrique à Givet (08) – Intervention rapide',
    metaDescription:
      'Panne de courant, disjoncteur qui saute, prise qui chauffe ? JE ELEC intervient rapidement pour vos dépannages électriques à Givet, Fromelennes et alentours.',
    icon: 'lucide:zap',
    excerpt: 'Coupure, disjoncteur qui saute, prise ou interrupteur hors service : diagnostic et réparation rapides.',
    intro: [
      'Une coupure de courant, un disjoncteur qui disjoncte en boucle ou une odeur de brûlé près d\'une prise : un problème électrique ne doit jamais attendre. JE ELEC intervient chez les particuliers et les professionnels de Givet, Fromelennes et de toute la Pointe des Ardennes pour localiser la panne et remettre votre installation en service en toute sécurité.',
      'Chaque intervention commence par un diagnostic méthodique : contrôle du tableau, des protections différentielles, des circuits et des points de raccordement. Vous savez exactement d\'où vient le défaut et ce qui doit être réparé avant que les travaux ne commencent.',
    ],
    features: [
      { title: 'Recherche de panne', text: 'Localisation des défauts d\'isolement, courts-circuits et faux contacts sur l\'ensemble de vos circuits.' },
      { title: 'Disjoncteur qui saute', text: 'Identification de l\'appareil ou du circuit en cause, remplacement des protections défectueuses.' },
      { title: 'Prises, interrupteurs, points lumineux', text: 'Remplacement d\'appareillage endommagé, qui chauffe ou qui ne fonctionne plus.' },
      { title: 'Remise en sécurité', text: 'Mise en sécurité provisoire ou définitive après un sinistre, un dégât des eaux ou une surtension.' },
    ],
    highlights: ['Diagnostic clair avant intervention', 'Particuliers & professionnels', 'Pièces de qualité professionnelle'],
    faq: [
      {
        q: 'Mon disjoncteur saute sans arrêt, que faire ?',
        a: 'Débranchez les appareils du circuit concerné puis réenclenchez le disjoncteur. S\'il saute encore à vide, le défaut vient probablement de l\'installation elle-même (humidité, câble abîmé, appareillage défectueux) : appelez un électricien plutôt que de forcer.',
      },
      {
        q: 'Intervenez-vous pour les professionnels ?',
        a: 'Oui, JE ELEC intervient aussi bien chez les particuliers que dans les commerces, bureaux et locaux tertiaires du secteur de Givet.',
      },
      {
        q: 'Le déplacement est-il facturé ?',
        a: 'Les conditions sont précisées au téléphone avant l\'intervention, pour que vous n\'ayez aucune surprise.',
      },
    ],
    related: ['tableau-electrique', 'mise-aux-normes-electriques', 'renovation-electrique'],
  },
  {
    slug: 'installation-electrique',
    name: 'Installation électrique',
    short: 'Installation',
    title: 'Installation électrique neuve à Givet et Fromelennes',
    metaTitle: 'Installation électrique neuve à Givet – Électricien 08',
    metaDescription:
      'Construction, extension, combles ou garage : JE ELEC réalise votre installation électrique complète, conforme NF C 15-100, dans la Pointe des Ardennes.',
    icon: 'lucide:plug-zap',
    excerpt: 'Construction, extension, garage ou local pro : une installation complète, pensée pour durer et conforme NF C 15-100.',
    intro: [
      'Construction neuve, extension, aménagement de combles, création d\'un garage ou d\'un atelier : JE ELEC conçoit et réalise votre installation électrique de A à Z, du tableau jusqu\'au dernier point lumineux.',
      'L\'installation est dimensionnée selon vos usages réels (cuisine, chauffage, recharge de véhicule, extérieur) et réalisée dans le respect de la norme NF C 15-100, pour un logement sûr, confortable et évolutif.',
    ],
    features: [
      { title: 'Étude des besoins', text: 'Plan d\'implantation des prises, éclairages et circuits spécialisés pièce par pièce.' },
      { title: 'Tableau & protections', text: 'Pose du tableau, des disjoncteurs et des interrupteurs différentiels adaptés.' },
      { title: 'Passage des câbles', text: 'Encastré, en goulotte ou en apparent selon la configuration du bâtiment.' },
      { title: 'Mise en service', text: 'Essais, contrôle des protections et explication de votre installation.' },
    ],
    highlights: ['Conforme NF C 15-100', 'Préparation au passage du Consuel', 'Résidentiel & tertiaire'],
    faq: [
      {
        q: 'Faut-il une attestation Consuel pour une installation neuve ?',
        a: 'Oui, une installation neuve doit obtenir une attestation de conformité visée par le Consuel avant la mise en service par le fournisseur d\'énergie. L\'installation est réalisée pour répondre à ces exigences.',
      },
      {
        q: 'Pouvez-vous prévoir une borne de recharge dès la construction ?',
        a: 'C\'est même conseillé : prévoir la ligne dès le départ coûte bien moins cher qu\'un ajout ultérieur.',
      },
    ],
    related: ['tableau-electrique', 'borne-de-recharge', 'domotique'],
  },
  {
    slug: 'renovation-electrique',
    name: 'Rénovation électrique',
    short: 'Rénovation',
    title: 'Rénovation électrique de maison et d\'appartement dans les Ardennes',
    metaTitle: 'Rénovation électrique à Givet et Fromelennes (08)',
    metaDescription:
      'Installation ancienne, fils en tissu, pas de terre ? JE ELEC rénove l\'électricité de votre maison ou appartement à Givet et dans la Pointe des Ardennes.',
    icon: 'lucide:house-plug',
    excerpt: 'Remplacement d\'une installation vétuste, partielle ou complète, en limitant les dégâts dans votre logement.',
    intro: [
      'Dans beaucoup de maisons de la Pointe des Ardennes, l\'électricité date de plusieurs décennies : absence de prise de terre, fusibles à broche, fils sous tissu, prises insuffisantes… Une installation vétuste est inconfortable, mais surtout dangereuse.',
      'JE ELEC prend en charge la rénovation électrique partielle ou complète de votre logement, en cherchant toujours la solution la moins invasive : réutilisation des gaines existantes quand c\'est possible, passages discrets, chantier propre.',
    ],
    features: [
      { title: 'Diagnostic de l\'existant', text: 'État des lieux de l\'installation et priorisation des travaux de sécurité.' },
      { title: 'Rénovation partielle', text: 'Une pièce, une cuisine, une salle de bain : rénovation ciblée selon votre budget.' },
      { title: 'Rénovation complète', text: 'Remplacement de l\'ensemble des circuits, du tableau et de l\'appareillage.' },
      { title: 'Achat ou vente', text: 'Remise à niveau suite à un diagnostic électrique immobilier défavorable.' },
    ],
    highlights: ['Chantier propre', 'Travaux phasés possibles', 'Conseils personnalisés'],
    faq: [
      {
        q: 'Comment savoir si mon installation doit être rénovée ?',
        a: 'Fusibles à broche, absence de différentiel 30 mA, prises sans terre, câbles en tissu ou installation de plus de 30 ans sont des signes qui doivent alerter. Un diagnostic permet de faire le point.',
      },
      {
        q: 'Peut-on rénover l\'électricité en restant dans le logement ?',
        a: 'Oui, dans la plupart des cas les travaux sont organisés pièce par pièce pour que vous gardiez l\'électricité le soir.',
      },
    ],
    related: ['mise-aux-normes-electriques', 'tableau-electrique', 'eclairage'],
  },
  {
    slug: 'mise-aux-normes-electriques',
    name: 'Mise aux normes',
    short: 'Normes',
    title: 'Mise aux normes électriques NF C 15-100 à Givet',
    metaTitle: 'Mise aux normes électrique NF C 15-100 – Givet (08)',
    metaDescription:
      'Mise en sécurité et mise en conformité NF C 15-100 de votre installation électrique à Givet, Fromelennes et alentours. Devis gratuit.',
    icon: 'lucide:shield-check',
    excerpt: 'Mise en sécurité et mise en conformité NF C 15-100 : terre, différentiels, liaisons équipotentielles.',
    intro: [
      'La norme NF C 15-100 encadre les installations électriques basse tension en France. Sans être obligatoire pour un logement existant, une mise aux normes est fortement recommandée : elle protège les personnes contre l\'électrocution et le logement contre l\'incendie.',
      'JE ELEC réalise la mise en sécurité (les points essentiels de protection) ou la mise en conformité complète de votre installation, à la suite d\'un diagnostic, d\'une vente, d\'une demande d\'assurance ou simplement pour votre tranquillité.',
    ],
    features: [
      { title: 'Prise de terre', text: 'Création ou reprise de la prise de terre et contrôle de sa valeur.' },
      { title: 'Protections différentielles', text: 'Installation d\'interrupteurs différentiels 30 mA sur tous les circuits.' },
      { title: 'Liaisons équipotentielles', text: 'Mise en conformité des salles de bain et des volumes de sécurité.' },
      { title: 'Suppression des risques', text: 'Remplacement des matériels vétustes, dangereux ou inadaptés.' },
    ],
    highlights: ['Norme NF C 15-100', 'Mise en sécurité ou conformité totale', 'Devis gratuit'],
    faq: [
      {
        q: 'La mise aux normes est-elle obligatoire ?',
        a: 'Pour un logement existant, ce n\'est pas une obligation légale générale. Elle peut en revanche être exigée lors de certains travaux, par un assureur ou recommandée suite au diagnostic électrique d\'une vente ou d\'une location.',
      },
      {
        q: 'Quelle différence entre mise en sécurité et mise en conformité ?',
        a: 'La mise en sécurité traite les points essentiels de protection des personnes. La mise en conformité aligne toute l\'installation sur la norme en vigueur (nombre de prises, circuits spécialisés, etc.).',
      },
    ],
    related: ['renovation-electrique', 'tableau-electrique', 'depannage-electrique'],
  },
  {
    slug: 'tableau-electrique',
    name: 'Tableau électrique',
    short: 'Tableau',
    title: 'Remplacement et installation de tableau électrique',
    metaTitle: 'Remplacement de tableau électrique à Givet',
    metaDescription:
      'Remplacement de tableau électrique vétuste, différentiels 30 mA, disjoncteurs modernes. JE ELEC, électricien à Givet, Fromelennes et alentours.',
    icon: 'lucide:circuit-board',
    excerpt: 'Remplacement d\'un tableau vétuste, ajout de protections, repérage clair des circuits.',
    intro: [
      'Le tableau électrique est le cœur de votre installation : c\'est lui qui protège chaque circuit et chaque occupant. Un tableau à fusibles, saturé ou sans protection différentielle adaptée doit être remplacé.',
      'JE ELEC installe des tableaux modernes, correctement dimensionnés et clairement repérés, avec de la réserve pour vos futurs équipements (borne de recharge, climatisation, extension…).',
    ],
    features: [
      { title: 'Remplacement complet', text: 'Dépose de l\'ancien tableau et pose d\'un tableau neuf pré-équipé.' },
      { title: 'Protections adaptées', text: 'Interrupteurs différentiels 30 mA, disjoncteurs calibrés selon la section des câbles.' },
      { title: 'Parafoudre', text: 'Protection de vos équipements contre les surtensions d\'origine atmosphérique.' },
      { title: 'Repérage', text: 'Étiquetage clair de chaque circuit pour retrouver facilement une protection.' },
    ],
    highlights: ['Réserve pour futurs équipements', 'Repérage soigné', 'Matériel de marque'],
    faq: [
      {
        q: 'Quand faut-il changer son tableau électrique ?',
        a: 'Présence de fusibles, absence de différentiel 30 mA, disjonctions fréquentes, tableau qui chauffe ou plus de place pour ajouter un circuit : autant de raisons de le remplacer.',
      },
      {
        q: 'Combien de temps dure un remplacement de tableau ?',
        a: 'En général une journée pour un logement, coupure de courant comprise. La durée exacte est précisée lors du devis.',
      },
    ],
    related: ['mise-aux-normes-electriques', 'renovation-electrique', 'borne-de-recharge'],
  },
  {
    slug: 'borne-de-recharge',
    name: 'Borne de recharge IRVE',
    short: 'Borne IRVE',
    title: 'Installation de borne de recharge pour véhicule électrique (IRVE)',
    metaTitle: 'Borne de recharge voiture électrique à Givet – IRVE',
    metaDescription:
      'Installation de borne de recharge et prise renforcée Green\'Up pour véhicule électrique par un électricien qualifié IRVE à Givet, Fromelennes et alentours.',
    icon: 'lucide:battery-charging',
    excerpt: 'Wallbox et prises renforcées Green\'Up posées par un installateur qualifié IRVE.',
    intro: [
      'Recharger sa voiture électrique ou hybride rechargeable à domicile, c\'est plus pratique, plus rapide et plus sûr qu\'une prise domestique classique. Encore faut-il une installation dimensionnée pour supporter plusieurs heures de charge à forte puissance.',
      'JE ELEC installe bornes de recharge (wallbox) et prises renforcées type Green\'Up, pour les maisons individuelles comme pour les professionnels. La qualification IRVE est exigée pour poser une borne de plus de 3,7 kW et ouvrir droit aux éventuelles aides.',
    ],
    features: [
      { title: 'Étude de puissance', text: 'Vérification de l\'abonnement, du tableau et de la capacité de votre installation.' },
      { title: 'Wallbox 7 kW à 22 kW', text: 'Choix de la borne selon votre véhicule, votre usage et votre installation (mono ou triphasé).' },
      { title: 'Prise renforcée Green\'Up', text: 'Solution économique pour une recharge lente sécurisée.' },
      { title: 'Ligne dédiée & protections', text: 'Circuit spécialisé, différentiel adapté et pilotage éventuel en heures creuses.' },
    ],
    highlights: ['Qualification IRVE', 'Maison, entreprise, copropriété', 'Pilotage heures creuses'],
    faq: [
      {
        q: 'Borne ou prise renforcée : que choisir ?',
        a: 'La prise renforcée (environ 3,2 kW) suffit pour de petits trajets quotidiens. Une borne de 7 kW recharge environ deux fois plus vite et permet une gestion intelligente de la charge.',
      },
      {
        q: 'Existe-t-il des aides pour installer une borne ?',
        a: 'Des aides et avantages fiscaux existent selon les situations et évoluent régulièrement. Ils imposent généralement une pose par un installateur qualifié IRVE : nous vous indiquons les dispositifs en vigueur lors du devis.',
      },
    ],
    related: ['tableau-electrique', 'installation-electrique', 'domotique'],
  },
  {
    slug: 'climatisation-reversible',
    name: 'Climatisation réversible',
    short: 'Clim',
    title: 'Climatisation réversible : chauffage et fraîcheur toute l\'année',
    metaTitle: 'Climatisation réversible à Givet – Installation',
    metaDescription:
      'Climatisation réversible (pompe à chaleur air-air) pour chauffer l\'hiver et rafraîchir l\'été. Pose par JE ELEC à Givet, Fromelennes et alentours.',
    icon: 'lucide:air-vent',
    excerpt: 'Pompe à chaleur air-air pour chauffer l\'hiver et rafraîchir l\'été avec un excellent rendement.',
    intro: [
      'La climatisation réversible (pompe à chaleur air-air) chauffe votre logement en hiver et le rafraîchit en été, avec une consommation électrique bien inférieure à celle de radiateurs classiques.',
      'JE ELEC vous conseille sur le type d\'appareil (monosplit, multisplit), la puissance adaptée à vos pièces et l\'emplacement des unités, puis réalise l\'installation et son raccordement électrique dans les règles de l\'art.',
    ],
    features: [
      { title: 'Bilan des besoins', text: 'Dimensionnement selon la surface, l\'isolation et l\'exposition des pièces.' },
      { title: 'Mono ou multisplit', text: 'Une unité par pièce ou plusieurs pièces sur un seul groupe extérieur.' },
      { title: 'Pose soignée', text: 'Emplacement discret des unités, liaisons et évacuation des condensats propres.' },
      { title: 'Raccordement électrique', text: 'Ligne dédiée et protections adaptées depuis le tableau.' },
    ],
    highlights: ['Chauffage + rafraîchissement', 'Économies d\'énergie', 'Conseil sur le choix du matériel'],
    faq: [
      {
        q: 'Une climatisation réversible peut-elle remplacer mon chauffage ?',
        a: 'Dans un logement correctement isolé, oui dans la majorité des cas. Dans les Ardennes, un appoint peut rester utile lors des grands froids : nous en discutons lors de la visite.',
      },
      {
        q: 'Faut-il une autorisation pour poser l\'unité extérieure ?',
        a: 'Selon la commune, la copropriété ou la visibilité depuis la rue, une déclaration préalable peut être nécessaire. Renseignez-vous en mairie avant les travaux.',
      },
    ],
    related: ['tableau-electrique', 'domotique', 'installation-electrique'],
  },
  {
    slug: 'domotique',
    name: 'Domotique',
    short: 'Domotique',
    title: 'Domotique et maison connectée',
    metaTitle: 'Domotique et maison connectée à Givet – JE ELEC',
    metaDescription:
      'Pilotez éclairage, volets, chauffage et sécurité depuis votre smartphone. Installation domotique par JE ELEC à Givet, Fromelennes et dans les Ardennes.',
    icon: 'lucide:smartphone',
    excerpt: 'Éclairage, volets, chauffage et sécurité pilotés depuis votre smartphone ou par scénarios.',
    intro: [
      'La domotique rend votre maison plus confortable et plus économe : volets qui se ferment au coucher du soleil, chauffage qui baisse en votre absence, éclairage pilotable à distance, alertes en cas d\'intrusion…',
      'JE ELEC installe des solutions domotiques fiables et évolutives, en neuf comme en rénovation, avec des produits sans fil quand il ne faut pas toucher aux murs.',
    ],
    features: [
      { title: 'Éclairage connecté', text: 'Variation, scénarios et commande à distance de vos luminaires.' },
      { title: 'Volets & ouvrants', text: 'Centralisation et programmation des volets roulants.' },
      { title: 'Gestion du chauffage', text: 'Programmation par pièce et pilotage à distance.' },
      { title: 'Sécurité', text: 'Intégration de l\'alarme, des détecteurs et de la visiophonie.' },
    ],
    highlights: ['Neuf & rénovation', 'Solutions sans fil', 'Prise en main expliquée'],
    faq: [
      {
        q: 'Peut-on installer la domotique dans une maison ancienne ?',
        a: 'Oui, grâce aux modules sans fil qui se logent derrière les interrupteurs existants, sans saignées ni gros travaux.',
      },
    ],
    related: ['motorisation-volets-roulants', 'alarme-visiophonie', 'eclairage'],
  },
  {
    slug: 'eclairage',
    name: 'Éclairage',
    short: 'Éclairage',
    title: 'Éclairage intérieur et extérieur LED',
    metaTitle: 'Éclairage LED intérieur et extérieur à Givet',
    metaDescription:
      'Spots encastrés, rubans LED, éclairage de jardin et de façade, détecteurs de présence : JE ELEC installe votre éclairage à Givet et dans la Pointe des Ardennes.',
    icon: 'lucide:lightbulb',
    excerpt: 'Spots, rubans LED, éclairage extérieur et détecteurs pour un éclairage confortable et économe.',
    intro: [
      'Un bon éclairage change complètement une pièce. JE ELEC conçoit et installe votre éclairage intérieur et extérieur : spots encastrés, suspensions, rubans LED, appliques, éclairage de terrasse, d\'allée ou de façade.',
      'Le passage aux LED et l\'ajout de détecteurs de présence ou d\'interrupteurs crépusculaires permettent de réduire nettement la consommation, notamment dans les locaux professionnels.',
    ],
    features: [
      { title: 'Éclairage intérieur', text: 'Spots, suspensions, rubans LED, variation d\'intensité.' },
      { title: 'Éclairage extérieur', text: 'Façade, terrasse, allée, jardin avec matériel étanche adapté.' },
      { title: 'Détection', text: 'Détecteurs de présence et interrupteurs crépusculaires.' },
      { title: 'Locaux professionnels', text: 'Relamping LED de commerces, bureaux et ateliers.' },
    ],
    highlights: ['LED basse consommation', 'Intérieur & extérieur', 'Particuliers & pros'],
    faq: [
      {
        q: 'Peut-on ajouter des spots encastrés dans un plafond existant ?',
        a: 'Oui, dans la plupart des plafonds (placo, faux plafond). Une vérification de l\'espace disponible et de l\'isolation est faite avant la pose.',
      },
    ],
    related: ['domotique', 'renovation-electrique', 'installation-electrique'],
  },
  {
    slug: 'alarme-visiophonie',
    name: 'Alarme & visiophonie',
    short: 'Alarme',
    title: 'Alarme, visiophonie et interphonie',
    metaTitle: 'Alarme et visiophone à Givet (08) – Installation',
    metaDescription:
      'Installation d\'alarme anti-intrusion, visiophone et interphone pour maisons et locaux professionnels à Givet, Fromelennes et dans la Pointe des Ardennes.',
    icon: 'lucide:shield-alert',
    excerpt: 'Alarme anti-intrusion, visiophone et interphone pour protéger votre maison ou votre local.',
    intro: [
      'Protéger sa maison ou son local professionnel, c\'est d\'abord dissuader. JE ELEC installe des systèmes d\'alarme anti-intrusion fiables, filaires ou sans fil, avec notifications sur smartphone.',
      'Pour le contrôle des accès, nous posons également visiophones et interphones : vous voyez qui sonne, vous ouvrez à distance, et vous pouvez même répondre depuis votre téléphone.',
    ],
    features: [
      { title: 'Alarme anti-intrusion', text: 'Centrale, détecteurs de mouvement et d\'ouverture, sirène.' },
      { title: 'Notifications', text: 'Alertes et pilotage de l\'alarme depuis votre smartphone.' },
      { title: 'Visiophone', text: 'Écran intérieur, platine de rue, ouverture du portail ou de la gâchette.' },
      { title: 'Interphonie', text: 'Solutions pour maisons, immeubles et locaux professionnels.' },
    ],
    highlights: ['Filaire ou sans fil', 'Pilotage smartphone', 'Maison & local pro'],
    faq: [
      {
        q: 'Alarme filaire ou sans fil ?',
        a: 'Le filaire est idéal en construction ou rénovation lourde. Le sans fil s\'installe rapidement dans un logement occupé, sans travaux.',
      },
    ],
    related: ['domotique', 'motorisation-volets-roulants', 'eclairage'],
  },
  {
    slug: 'motorisation-volets-roulants',
    name: 'Motorisation de volets',
    short: 'Volets',
    title: 'Motorisation de volets roulants',
    metaTitle: 'Motorisation de volets roulants à Givet – JE ELEC',
    metaDescription:
      'Remplacez sangles et manivelles par des volets roulants motorisés, centralisés et programmables. Électricien à Givet, Fromelennes et dans les Ardennes.',
    icon: 'lucide:blinds',
    excerpt: 'Fini les sangles et manivelles : volets motorisés, centralisés et programmables.',
    intro: [
      'Motoriser ses volets roulants, c\'est gagner en confort au quotidien, mais aussi en sécurité (simulation de présence) et en économies d\'énergie (fermeture automatique le soir en hiver).',
      'JE ELEC motorise vos volets existants lorsque c\'est possible, raccorde les moteurs et installe les commandes individuelles, centralisées ou connectées.',
    ],
    features: [
      { title: 'Motorisation de l\'existant', text: 'Remplacement de la sangle ou de la manivelle par un moteur tubulaire.' },
      { title: 'Commande filaire ou radio', text: 'Interrupteur mural, télécommande ou commande sans fil.' },
      { title: 'Centralisation', text: 'Ouverture et fermeture de tous les volets en un geste.' },
      { title: 'Programmation', text: 'Horaires, capteur solaire ou pilotage depuis l\'application.' },
    ],
    highlights: ['Confort au quotidien', 'Simulation de présence', 'Compatible domotique'],
    faq: [
      {
        q: 'Tous les volets roulants peuvent-ils être motorisés ?',
        a: 'La grande majorité oui. Une vérification du coffre, du tablier et de l\'axe est faite pour choisir le moteur adapté.',
      },
    ],
    related: ['domotique', 'alarme-visiophonie', 'renovation-electrique'],
  },
  {
    slug: 'vmc-ventilation',
    name: 'VMC & ventilation',
    short: 'VMC',
    title: 'VMC : installation, remplacement et contrôle à Givet',
    metaTitle: 'VMC à Givet : installation et remplacement',
    metaDescription:
      'Installation, remplacement et contrôle de VMC simple flux à Givet, Fromelennes et alentours. Un air sain et un logement sans humidité. Devis gratuit.',
    icon: 'lucide:fan',
    excerpt: 'Installation, remplacement et contrôle de VMC pour un air sain et un logement sans humidité.',
    intro: [
      'La ventilation mécanique contrôlée (VMC) renouvelle l\'air de votre logement en permanence : elle évacue l\'humidité, les odeurs et les polluants de la cuisine et des pièces d\'eau. Sans elle, ou avec un moteur fatigué, la condensation s\'installe et les moisissures apparaissent, un problème fréquent dans les maisons de la vallée de la Meuse.',
      'JE ELEC installe, remplace et contrôle votre VMC. Lorsqu\'un caisson est bruyant, encrassé ou en panne, un diagnostic permet de savoir s\'il faut le nettoyer, le réparer ou le remplacer, et de vérifier que les bouches et les entrées d\'air jouent bien leur rôle.',
    ],
    features: [
      { title: 'Diagnostic de la VMC', text: 'Contrôle du caisson, du débit aux bouches, des entrées d\'air et du raccordement électrique.' },
      { title: 'Remplacement du caisson', text: 'Remplacement d\'un moteur bruyant, défaillant ou hors d\'âge par un modèle récent et économe.' },
      { title: 'Installation neuve', text: 'Pose d\'une VMC simple flux autoréglable ou hygroréglable, en rénovation comme en construction.' },
      { title: 'Bouches et entrées d\'air', text: 'Mise en place ou remplacement des bouches d\'extraction et des entrées d\'air sur les menuiseries.' },
    ],
    highlights: ['Air sain, moins d\'humidité', 'Remplacement après diagnostic', 'Simple flux autoréglable ou hygroréglable'],
    faq: [
      {
        q: 'Faut-il arrêter la VMC de temps en temps ?',
        a: 'Non : une VMC est conçue pour fonctionner en continu. La couper favorise l\'humidité et la condensation dans le logement.',
      },
      {
        q: 'Ma VMC est bruyante ou n\'aspire plus, que faire ?',
        a: 'Un bruit inhabituel ou une aspiration faible signalent souvent un caisson encrassé ou un moteur usé. Un contrôle permet de savoir s\'il suffit de l\'entretenir ou s\'il faut le remplacer.',
      },
      {
        q: 'Autoréglable ou hygroréglable : quelle différence ?',
        a: 'La VMC autoréglable extrait un débit d\'air constant. L\'hygroréglable adapte son débit au taux d\'humidité des pièces, ce qui limite les pertes de chaleur.',
      },
    ],
    related: ['renovation-electrique', 'installation-electrique', 'climatisation-reversible'],
  },
]

export const serviceBySlug = (slug: string) => services.find(s => s.slug === slug)
