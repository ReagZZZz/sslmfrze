export type PageId =
  | 'accueil'
  | 'formations'
  | 'vie-mfr'
  | 'entreprises'
  | 'contact'
  | 'mentions-legales';
export type UserProfile = 'eleve' | 'parent' | 'entreprise';

export type FormationLevel =
  | '4e/3e'
  | 'CAP'
  | 'Bac Pro'
  | 'BTS'
  | 'Post-Bac / DE'
  | 'Formation continue';

export type FormationDomain =
  | 'Orientation & Découverte'
  | 'Services aux personnes & Territoires'
  | 'Petite enfance & Santé'
  | 'Adultes, VAE & Tutorat';

export type AccentTone = 'sauge' | 'ardoise' | 'terracotta' | 'prune' | 'ocre';

export interface Formation {
  id: string;
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  level: FormationLevel;
  domain: FormationDomain;
  duration: string;
  rhythmSummary: string;
  mfrSharePercent: number;
  companySharePercent: number;
  scheduleLabel: string;
  /** 12-week visual strip of a typical term: 'mfr' | 'entreprise' | 'vacances' */
  termPattern: Array<'mfr' | 'entreprise' | 'vacances'>;
  status: string[];
  accent: AccentTone;
  rncp?: string;
  diploma: string;
  tagline: string;
  description: string;
  prerequisites: string[];
  objectives: string[];
  careers: string[];
  furtherStudies: string[];
  image: string;
  imageCaption: string;
  nextIntake: string;
  internshipWindow: string;
}

export interface KeyFigure {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  profile: 'eleve' | 'parent' | 'entreprise' | 'equipe';
  formationTag: string;
}

export interface NewsEvent {
  id: string;
  type: 'Portes Ouvertes' | 'Vie de la MFR' | 'Alternance' | 'Orientation';
  date: string;
  time?: string;
  title: string;
  summary: string;
  highlight?: boolean;
}

export interface FaqItem {
  id: string;
  category: 'Général' | 'Alternance' | 'Inscription' | 'Internat';
  question: string;
  answer: string;
}

export const MFR_INFO = {
  name: 'MFR de Saint-Sauveur-Villages',
  subtitle: 'Maison Familiale Rurale • CFA • IFAP (Saint-Sauveur-Lendelin)',
  addressLine: 'Route de la Rondehaye',
  postalCity: '50490 Saint-Sauveur-Villages',
  fullAddress: 'Route de la Rondehaye, 50490 Saint-Sauveur-Villages, France',
  department: 'Manche (50) — Normandie',
  phone: '02 33 07 72 61',
  phoneHref: 'tel:+33233077261',
  email: 'mfr.st-sauveur-lendelin@mfr.asso.fr',
  hours: 'Du lundi au vendredi, de 8h00 à 17h30',
  coordinates: {
    lat: 49.129508,
    lng: -1.419496,
  },
  labels: [
    {
      name: 'Qualiopi',
      detail: 'Actions de formation, apprentissage & VAE',
      logo: '/images/logos/qualiopi.png',
      alt: 'Qualiopi processus certifié République Française — Actions de formation, Actions de formation par apprentissage, VAE',
    },
    {
      name: 'LUCIE 26000',
      detail: 'Engagement RSE & responsabilité sociétale',
      logo: '/images/logos/lucie-26000.png',
      alt: 'Label LUCIE 26000 — Responsabilité sociétale des organisations',
    },
    {
      name: 'L’Aventure du Vivant',
      detail: 'Enseignement agricole sous contrat',
      logo: '/images/logos/aventure-du-vivant.png',
      alt: 'L’Aventure du Vivant — Enseignement agricole, les métiers grandeur nature',
    },
    {
      name: 'Région Normandie',
      detail: 'Partenaire formation & apprentissage',
      logo: '/images/logos/region-normandie.jpg',
      alt: 'Logo Région Normandie',
    },
    {
      name: 'La Manche — Le Département',
      detail: 'Collectivité partenaire du territoire',
      logo: '/images/logos/la-manche.jpg',
      alt: 'Logo La Manche — Le Département',
    },
    {
      name: 'Union européenne — Erasmus+',
      detail: 'Cofinancé par l’Union européenne — Mobilité des apprenants',
      logo: '/images/logos/union-europeenne-erasmus.png',
      alt: 'Cofinancé par l’Union européenne',
    },
  ],
} as const;

export const PROFILE_GUIDANCE: Record<
  UserProfile,
  {
    label: string;
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: { label: string; target: PageId; filterLevel?: FormationLevel };
    secondaryCta: { label: string; target: PageId };
    quickLinks: Array<{ title: string; subtitle: string; target: PageId; filterLevel?: FormationLevel }>;
  }
> = {
  eleve: {
    label: 'Je suis élève ou jeune',
    eyebrow: 'Parcours Jeune & Orientation',
    headline: 'Trouve un métier qui te ressemble en apprenant sur le terrain',
    description:
      'Dès la 4e ou après la 3e, alterne entre la MFR et de vraies expériences professionnelles. Des petites classes, une ambiance familiale et un vrai suivi pour prendre confiance.',
    primaryCta: { label: 'Explorer les formations', target: 'formations' },
    secondaryCta: { label: 'Découvrir l’internat et la vie ici', target: 'vie-mfr' },
    quickLinks: [
      {
        title: '4e / 3e d’Orientation',
        subtitle: 'Tester plusieurs métiers en stage dès le collège',
        target: 'formations',
        filterLevel: '4e/3e',
      },
      {
        title: 'Bac Pro SAPAT & Petite Enfance',
        subtitle: 'Des diplômes reconnus pour agir auprès des autres',
        target: 'formations',
        filterLevel: 'Bac Pro',
      },
      {
        title: 'Venir aux Portes Ouvertes',
        subtitle: 'Visiter les locaux et rencontrer les élèves',
        target: 'contact',
      },
    ],
  },
  parent: {
    label: 'Je suis parent',
    eyebrow: 'Parcours Familles & Accompagnement',
    headline: 'Un cadre rassurant, à taille humaine, où chaque jeune est connu et suivi',
    description:
      'Association familiale sous contrat avec l’État, notre MFR associe étroitement les familles au parcours scolaire. Suivi individualisé, internat bienveillant et 94 % de réussite aux examens.',
    primaryCta: { label: 'Prendre RDV / Pré-inscription', target: 'contact' },
    secondaryCta: { label: 'Visiter la vie à la MFR', target: 'vie-mfr' },
    quickLinks: [
      {
        title: 'Comment fonctionne l’alternance ?',
        subtitle: 'Un rythme équilibré qui redonne goût d’apprendre',
        target: 'accueil',
      },
      {
        title: 'Internat & restauration sur place',
        subtitle: 'Repas cuisinés sur place et veillées encadrées',
        target: 'vie-mfr',
      },
      {
        title: 'Frais, bourses & inscription',
        subtitle: 'Échangez directement avec notre équipe de direction',
        target: 'contact',
      },
    ],
  },
  entreprise: {
    label: 'Je suis une entreprise',
    eyebrow: 'Parcours Entreprises & Maîtres de stage',
    headline: 'Recrutez et formez vos futurs collaborateurs au cœur de la Manche',
    description:
      'Crèches, EHPAD, structures médico-sociales, collectivités, associations ou artisans : accueillez un stagiaire ou un apprenti accompagné toute l’année par nos formateurs.',
    primaryCta: { label: 'Déposer une offre de stage / apprentissage', target: 'entreprises' },
    secondaryCta: { label: 'Verser la taxe d’apprentissage', target: 'entreprises' },
    quickLinks: [
      {
        title: 'Calendrier des stages 2026-2027',
        subtitle: 'Anticipez les périodes d’accueil selon les filières',
        target: 'entreprises',
      },
      {
        title: 'Aides à l’apprentissage & tutorat',
        subtitle: 'Accompagnement administratif clé en main par notre CFA',
        target: 'entreprises',
      },
      {
        title: 'Formation au Tutorat',
        subtitle: 'Outiller vos tuteurs et maîtres d’apprentissage',
        target: 'formations',
        filterLevel: 'Formation continue',
      },
    ],
  },
};

export const KEY_FIGURES: KeyFigure[] = [
  {
    value: 94,
    suffix: ' %',
    label: 'de réussite aux examens',
    detail: 'Tous diplômes confondus (DNB, CAP, Bac Pro, Diplôme d’État)',
  },
  {
    value: 89,
    suffix: ' %',
    label: 'd’élèves satisfaits',
    detail: 'Pour l’écoute, le suivi individualisé et la vie de groupe',
  },
  {
    value: 120,
    prefix: '+ de ',
    suffix: '',
    label: 'structures partenaires',
    detail: 'Crèches, écoles, EHPAD, collectivités et entreprises de la Manche',
  },
  {
    value: 18,
    suffix: ' élèves',
    label: 'en moyenne par classe',
    detail: 'Des groupes à taille humaine où personne n’est un numéro',
  },
];

export const FORMATIONS: Formation[] = [
  {
    id: '4e-3e',
    slug: '4e-3e-orientation',
    code: 'DNB • Collège',
    title: '4e & 3e d’Orientation par alternance',
    shortTitle: '4e / 3e d’Orientation',
    level: '4e/3e',
    domain: 'Orientation & Découverte',
    duration: '1 ou 2 ans',
    rhythmSummary: '50 % MFR • 50 % Stages de découverte',
    mfrSharePercent: 50,
    companySharePercent: 50,
    scheduleLabel: '1 semaine à la MFR / 1 semaine en entreprise (2 semaines en 3e)',
    termPattern: [
      'mfr',
      'entreprise',
      'mfr',
      'entreprise',
      'mfr',
      'entreprise',
      'vacances',
      'mfr',
      'entreprise',
      'mfr',
      'entreprise',
      'mfr',
    ],
    status: ['Voie scolaire en alternance', 'Internat ou demi-pension'],
    accent: 'sauge',
    diploma: 'Diplôme National du Brevet (DNB — Série Professionnelle) + ASSR 2 & PSC1',
    tagline: 'Découvrir plusieurs métiers concrets pour choisir sa voie après la 3e en toute sérénité.',
    description:
      'Les classes de 4e et 3e de l’enseignement agricole permettent aux collégiens de retrouver le plaisir d’apprendre grâce à des projets concrets et des stages variés dans tous les secteurs (artisanat, commerce, petite enfance, agriculture, mécanique, services…).',
    prerequisites: [
      'Entrée en 4e : après une classe de 5e (avis de passage du conseil de classe)',
      'Entrée en 3e : après une classe de 4e générale ou agricole',
      'Motivation pour découvrir le monde professionnel en alternance',
    ],
    objectives: [
      'Consolider le socle commun (français, mathématiques, anglais, sciences, histoire-géographie)',
      'Explorer jusqu’à 4 à 6 secteurs professionnels différents sur 2 ans',
      'Construire un projet d’orientation réaliste et choisi pour le lycée ou l’apprentissage',
      'Développer l’autonomie, la prise de parole et la vie en collectivité',
    ],
    careers: [
      'Découverte multi-métiers sans spécialisation définitive',
      'Première expérience concrète valorisée sur le CV',
    ],
    furtherStudies: [
      'Bac Pro SAPAT à la MFR de Saint-Sauveur-Villages',
      'Tous CAP ou Bac Pro (voie scolaire ou apprentissage)',
      'Seconde Générale et Technologique (selon projet)',
    ],
    image: '/images/mfr-hero-students.jpg',
    imageCaption: 'Photographie illustrative — Élèves en travail collaboratif dans la cour de la MFR',
    nextIntake: 'Rentrée de septembre 2027 (pré-inscriptions ouvertes dès maintenant)',
    internshipWindow: '18 à 20 semaines de stage réparties de septembre à juin',
  },
  {
    id: 'bac-pro-sapat',
    slug: 'bac-pro-sapat',
    code: 'Niveau 4 • Bac Pro',
    title: 'Bac Pro SAPAT — Services aux Personnes et Animation dans les Territoires',
    shortTitle: 'Bac Pro SAPAT',
    level: 'Bac Pro',
    domain: 'Services aux personnes & Territoires',
    duration: '3 ans (ou 2 ans après un CAP)',
    rhythmSummary: '50 % MFR • 50 % Structures professionnelles',
    mfrSharePercent: 50,
    companySharePercent: 50,
    scheduleLabel: '2 semaines à la MFR / 2 semaines en structure (stages diversifiés)',
    termPattern: [
      'mfr',
      'mfr',
      'entreprise',
      'entreprise',
      'mfr',
      'mfr',
      'vacances',
      'entreprise',
      'entreprise',
      'mfr',
      'mfr',
      'entreprise',
    ],
    status: ['Voie scolaire en alternance', 'Apprentissage possible dès la 1re'],
    accent: 'ardoise',
    rncp: 'RNCP37705',
    diploma: 'Baccalauréat Professionnel SAPAT (Ministère de l’Agriculture) + BEPA SAP en 1re',
    tagline: 'Se former aux métiers du soin, de l’animation, de la petite enfance et du dynamisme rural.',
    description:
      'Le Bac Pro SAPAT prépare des professionnels polyvalents capables d’accompagner tous les publics (enfants, personnes âgées, familles, habitants d’un territoire) dans des structures sanitaires, sociales, éducatives, touristiques ou associatives.',
    prerequisites: [
      'En Seconde Pro : après une classe de 3e (générale, prépa-métiers ou MFR)',
      'En Première Pro : après un CAP (AEPE, SAPVER…) ou une 2nde générale/pro sur dossier',
      'Goût du contact humain, sens de l’écoute et envie de s’engager',
    ],
    objectives: [
      'Accompagner les actes de la vie quotidienne et le bien-être des personnes',
      'Concevoir et animer des actions éducatives, sociales, culturelles ou touristiques',
      'Communiquer avec les familles, les équipes pluridisciplinaires et les partenaires locaux',
      'Valider le diplôme intermédiaire et préparer sereinement les concours ou le Post-Bac',
    ],
    careers: [
      'Agent social / Accompagnant éducatif ou d’animation',
      'Assistant en structure petite enfance, scolaire ou périscolaire',
      'Agent de services en EHPAD, résidence autonomie ou aide à domicile',
      'Chargé d’accueil ou animateur de territoire (collectivités, tourisme rural)',
    ],
    furtherStudies: [
      'DE Auxiliaire de Puériculture (IFAP sur place) ou Aide-Soignant',
      'BTS ESF (Économie Sociale Familiale) ou BTS SP3S (Services et Prestations des Secteurs Sanitaire et Social)',
      'Écoles d’infirmiers (IFSI via Parcoursup), Moniteur-Éducateur, Éducateur de Jeunes Enfants',
    ],
    image: '/images/mfr-entreprise-tutorat.jpg',
    imageCaption: 'Photographie illustrative — Mise en situation professionnelle avec une tutrice en structure sociale',
    nextIntake: 'Rentrée de septembre 2027 (admission sur entretien individuel)',
    internshipWindow: '20 semaines de stage par an (petite enfance, personnes âgées, territoire)',
  },
  {
    id: 'cap-aepe',
    slug: 'cap-aepe',
    code: 'Niveau 3 • CAP',
    title: 'CAP AEPE — Accompagnant Éducatif Petite Enfance',
    shortTitle: 'CAP AEPE Petite Enfance',
    level: 'CAP',
    domain: 'Petite enfance & Santé',
    duration: '10 mois à 2 ans selon profil',
    rhythmSummary: '35 % MFR • 65 % Crèche, École ou Accueil',
    mfrSharePercent: 35,
    companySharePercent: 65,
    scheduleLabel: '1 semaine à la MFR / 2 semaines en structure petite enfance',
    termPattern: [
      'mfr',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
      'entreprise',
      'vacances',
      'mfr',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
    ],
    status: ['Apprentissage (rémunéré)', 'Formation continue / Reconversion (CPF)'],
    accent: 'terracotta',
    rncp: 'RNCP38565',
    diploma: 'Certificat d’Aptitude Professionnelle Accompagnant Éducatif Petite Enfance',
    tagline: 'Le diplôme de référence pour travailler au quotidien auprès des enfants de 0 à 6 ans.',
    description:
      'Alliant ateliers pratiques à la MFR (soins d’hygiène, éveil, nutrition, sécurité) et immersion régulière en crèche, micro-crèche ou école maternelle, le CAP AEPE forme des professionnels bienveillants et immédiatement opérationnels.',
    prerequisites: [
      'À partir de 16 ans (ou 15 ans après la 3e) pour l’apprentissage',
      'Parcours en 10 mois accessible aux titulaires d’un CAP/Bac ou adultes en reconversion',
      'Qualités relationnelles, patience, rigueur d’hygiène et sens des responsabilités',
    ],
    objectives: [
      'Accompagner le développement moteur, affectif et langagier du jeune enfant',
      'Assurer les soins quotidiens dans le respect strict des règles d’hygiène et de sécurité',
      'Collaborer avec les parents et l’équipe éducative en accueil collectif ou individuel',
      'Animer des activités ludiques et créatives adaptées à chaque âge',
    ],
    careers: [
      'Accompagnant éducatif en crèche, halte-garderie ou micro-crèche',
      'ATSEM en école maternelle (après réussite au concours territorial)',
      'Assistant·e maternel·le agréé·e ou garde d’enfants à domicile',
      'Animateur en accueil de loisirs (ALSH / périscolaire)',
    ],
    furtherStudies: [
      'DE Auxiliaire de Puériculture directement à l’IFAP de la MFR',
      'Bac Pro SAPAT (entrée directe en 1re)',
      'Concours ATSEM ou Diplôme d’État d’Accompagnant Éducatif et Social (DEAES)',
    ],
    image: '/images/mfr-petite-enfance.jpg',
    imageCaption: 'Photographie illustrative — Atelier d’éveil petite enfance en situation réelle',
    nextIntake: 'Rentrée de septembre 2027 (contrat d’apprentissage ou financement CPF/Région)',
    internshipWindow: 'Alternance continue toute l’année en crèche, école maternelle ou MAM',
  },
  {
    id: 'de-auxiliaire-puericulture',
    slug: 'de-auxiliaire-puericulture',
    code: 'Niveau 4 • IFAP',
    title: 'DE Auxiliaire de Puériculture (IFAP)',
    shortTitle: 'DE Auxiliaire de Puériculture',
    level: 'Post-Bac / DE',
    domain: 'Petite enfance & Santé',
    duration: '12 à 18 mois en alternance',
    rhythmSummary: '45 % IFAP • 55 % Stages cliniques & Crèches',
    mfrSharePercent: 45,
    companySharePercent: 55,
    scheduleLabel: 'Alternance entre blocs de cours IFAP, stages hospitaliers et employeur',
    termPattern: [
      'mfr',
      'mfr',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
    ],
    status: ['Apprentissage (sans frais de scolarité)', 'Voie initiale / Financement Région'],
    accent: 'terracotta',
    rncp: 'RNCP35832',
    diploma: 'Diplôme d’État d’Auxiliaire de Puériculture (Ministère de la Santé)',
    tagline: 'Un métier de santé et d’écoute au plus près des nouveau-nés, jeunes enfants et parents.',
    description:
      'Notre Institut de Formation d’Auxiliaires de Puériculture (IFAP) forme des professionnels de santé qualifiés grâce à des plateaux techniques dédiés et un fort ancrage auprès des maternités, services de pédiatrie et crèches de la Manche.',
    prerequisites: [
      'Avoir au moins 17 ans à la date d’entrée en formation (aucun diplôme exigé, sélection sur dossier + entretien)',
      'Aptitude médicale et vaccinations réglementaires à jour',
      'Intérêt marqué pour le soin pédiatrique, la prévention et l’accompagnement parental',
    ],
    objectives: [
      'Accompagner l’enfant dans les actes essentiels de la vie quotidienne et les activités d’éveil',
      'Réaliser les soins cliniques courants en collaboration avec la puéricultrice ou la sage-femme',
      'Prévenir les risques, entretenir l’environnement et transmettre les observations en équipe',
      'Soutenir la parentalité avec bienveillance dès la naissance',
    ],
    careers: [
      'Auxiliaire de puériculture en maternité ou service de pédiatrie / néonatalogie',
      'Auxiliaire de puériculture en crèche collective, familiale ou multi-accueil',
      'Professionnel·le en PMI (Protection Maternelle et Infantile) ou pouponnière',
    ],
    furtherStudies: [
      'Accès passerelle vers l’IFSI (Infirmier Diplômé d’État)',
      'Éducateur de Jeunes Enfants (EJE)',
      'Spécialisations en accompagnement du handicap ou coordination petite enfance',
    ],
    image: '/images/mfr-petite-enfance.jpg',
    imageCaption: 'Photographie illustrative — Apprentie auxiliaire de puériculture et sa tutrice en structure d’accueil',
    nextIntake: 'Sélection au printemps — Rentrée septembre 2027',
    internshipWindow: '4 stages cliniques obligatoires (maternité, crèche, pédiatrie, handicap/structure)',
  },
  {
    id: 'bts-reseau-normandie',
    slug: 'passerelle-bts-esf-sp3s',
    code: 'Niveau 5 • Bac +2',
    title: 'Passerelle BTS Services & Social (ESF / SP3S) — Réseau MFR Normandie',
    shortTitle: 'Passerelle BTS (ESF / SP3S)',
    level: 'BTS',
    domain: 'Services aux personnes & Territoires',
    duration: '2 ans en alternance',
    rhythmSummary: '40 % Centre MFR • 60 % Entreprise / Collectivité',
    mfrSharePercent: 40,
    companySharePercent: 60,
    scheduleLabel: '2 semaines en centre / 3 semaines en structure employeur',
    termPattern: [
      'mfr',
      'mfr',
      'entreprise',
      'entreprise',
      'entreprise',
      'mfr',
      'mfr',
      'entreprise',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
    ],
    status: ['Apprentissage', 'Contrat de professionnalisation', 'Accompagnement passerelle'],
    accent: 'ardoise',
    diploma: 'BTS Économie Sociale Familiale (ESF) ou BTS SP3S (via nos MFR partenaires de Normandie)',
    tagline: 'Poursuivez après le Bac Pro SAPAT vers des fonctions de coordination et d’encadrement.',
    description:
      'La MFR de Saint-Sauveur-Villages accompagne ses bacheliers SAPAT dans la continuité vers les BTS du réseau MFR Normandie : aide au dossier Parcoursup, mise en relation avec les employeurs de la Manche et préparation à l’apprentissage Bac +2.',
    prerequisites: [
      'Titulaire d’un Bac Pro SAPAT, ASSP, Bac ST2S ou Bac Général',
      'Projet affirmé dans la coordination sociale, médico-sociale ou l’accompagnement budgétaire et familial',
    ],
    objectives: [
      'Concevoir et piloter des projets d’accompagnement social ou de gestion de services',
      'Encadrer des équipes de proximité dans les structures sanitaires, sociales ou associatives',
      'Maîtriser les politiques publiques, l’accès aux droits et les relations partenaires',
    ],
    careers: [
      'Coordinateur de secteur en aide à domicile ou résidence seniors',
      'Conseiller en habitat, gestion budgétaire ou vie quotidienne',
      'Gestionnaire conseil en organisme de protection sociale (CAF, CPAM, MSA, mutuelles)',
    ],
    furtherStudies: [
      'DECESF (Conseiller en Économie Sociale Familiale — Bac +3)',
      'Licence Professionnelle Intervention Sociale ou Management des Structures',
    ],
    image: '/images/mfr-vie-campus.jpg',
    imageCaption: 'Photographie illustrative — Séance d’accompagnement à l’orientation post-bac à la MFR',
    nextIntake: 'Accompagnement Parcoursup dès janvier 2027 pour la rentrée de septembre',
    internshipWindow: 'Contrat d’apprentissage sur 24 mois auprès des partenaires de la Manche',
  },
  {
    id: 'formation-continue',
    slug: 'formation-continue-adultes-vae-tutorat',
    code: 'Adultes • Pro',
    title: 'Formation Continue : Assistant·e de Vie (IPERIA), VAE & Tutorat',
    shortTitle: 'Adultes, IPERIA, VAE & Tutorat',
    level: 'Formation continue',
    domain: 'Adultes, VAE & Tutorat',
    duration: 'Modules courts (2 jours) à parcours certifiants (6–12 mois)',
    rhythmSummary: 'Rythme modulable • Compatible activité salariée',
    mfrSharePercent: 30,
    companySharePercent: 70,
    scheduleLabel: 'Sessions regroupées + accompagnement individuel à la carte',
    termPattern: [
      'mfr',
      'entreprise',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
      'entreprise',
      'entreprise',
      'mfr',
      'entreprise',
      'entreprise',
      'mfr',
    ],
    status: ['CPF', 'OPCO / Plan de développement', 'France Travail', 'IPERIA'],
    accent: 'prune',
    diploma: 'Titres professionnels, blocs IPERIA, accompagnement VAE et certification Maître d’Apprentissage',
    tagline: 'Faire reconnaître son expérience, monter en compétences ou devenir tuteur certifié.',
    description:
      'Notre pôle Formation Continue accompagne les salariés du particulier employeur (assistantes maternelles, gardes d’enfants, assistants de vie), les professionnels en reconversion via la VAE et les tuteurs d’entreprises souhaitant structurer l’accueil des apprentis.',
    prerequisites: [
      'Salariés, demandeurs d’emploi, assistant·es maternel·les agréé·es ou tuteurs d’entreprise',
      'Entretien de positionnement gratuit pour construire un parcours et un financement sur mesure',
    ],
    objectives: [
      'Valider un diplôme (CAP AEPE, DEAP, Titre Pro) par la Validation des Acquis de l’Expérience (VAE)',
      'Actualiser ses pratiques petite enfance et maintien à domicile via les modules labellisés IPERIA',
      'Maîtriser les clés pédagogiques et réglementaires du rôle de Maître d’Apprentissage / Tuteur',
    ],
    careers: [
      'Assistant·e de vie auprès de personnes âgées ou en situation de handicap',
      'Assistant·e maternel·le spécialisé·e',
      'Tuteur / Maître d’apprentissage référent en entreprise ou collectivité',
    ],
    furtherStudies: [
      'Accès facilité aux blocs complémentaires CAP AEPE ou DE Auxiliaire de Puériculture',
      'Certification de compétences en tutorat (Permis de Former)',
    ],
    image: '/images/mfr-entreprise-tutorat.jpg',
    imageCaption: 'Photographie illustrative — Session d’accompagnement individuel et formation au tutorat',
    nextIntake: 'Entrées permanentes toute l’année (sessions mensuelles)',
    internshipWindow: 'Adapté à l’emploi du temps salarié ou en période de mise en situation (PMSMP)',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'emilie',
    quote:
      'L’apprentissage me permet de développer mes compétences directement sur le terrain, auprès des enfants et de professionnels expérimentés. L’alternance entre la MFR et la crèche donne du sens à mes apprentissages et m’a aidée à gagner en confiance.',
    author: 'Émilie',
    role: 'Apprentie Auxiliaire de Puériculture (IFAP)',
    profile: 'eleve',
    formationTag: 'DE Auxiliaire de Puériculture',
  },
  {
    id: 'valerie',
    quote:
      'Pour nous, parents, cela a été un vrai soulagement de voir notre fils retrouver le sourire le dimanche soir avant de repartir à l’internat. L’équipe appelle dès qu’il faut faire un point : on sent qu’il est vraiment connu et encouragé.',
    author: 'Stéphanie & Marc',
    role: 'Parents d’un élève de 3e d’Orientation (secteur Coutances)',
    profile: 'parent',
    formationTag: '4e / 3e d’Orientation',
  },
  {
    id: 'melanie',
    quote:
      'Accueillir une apprentie, c’est transmettre notre savoir-faire et participer à la formation des professionnels de demain. Le lien constant avec les formateurs de Saint-Sauveur-Villages rend le suivi simple, fluide et très sérieux.',
    author: 'Mélanie',
    role: 'Maître d’apprentissage en multi-accueil (Manche)',
    profile: 'entreprise',
    formationTag: 'Partenaire Petite Enfance',
  },
  {
    id: 'corinne',
    quote:
      'Notre volonté est d’accompagner chaque apprenant dans la construction de son projet, en tenant compte de son rythme et de ses aspirations. Ici, personne n’est un numéro : l’expérience de terrain devient la force de sa réussite.',
    author: 'Corinne',
    role: 'Équipe de direction pédagogique — MFR Saint-Sauveur-Villages',
    profile: 'equipe',
    formationTag: 'Accompagnement MFR',
  },
];

export const NEWS_EVENTS: NewsEvent[] = [
  {
    id: 'jpo-janvier',
    type: 'Portes Ouvertes',
    date: 'Samedi 23 janvier 2027',
    time: '9h00 – 17h00',
    title: 'Journée Portes Ouvertes — Visite de la MFR, de l’internat et ateliers métiers',
    summary:
      'Rencontrez nos formateurs, échangez avec nos élèves et visitez nos plateaux techniques petite enfance, nos salles de cours et l’internat.',
    highlight: true,
  },
  {
    id: 'jpo-mars',
    type: 'Portes Ouvertes',
    date: 'Samedi 13 mars 2027',
    time: '9h00 – 17h00',
    title: 'Portes Ouvertes de Printemps & Speed-dating Alternance',
    summary:
      'Venez avec votre projet (ou vos questions !) et découvrez les offres de contrats d’apprentissage de nos entreprises partenaires dans la Manche.',
  },
  {
    id: 'erasmus-mob',
    type: 'Vie de la MFR',
    date: 'Printemps 2027',
    title: 'Mobilité européenne Erasmus+ : nos Bac Pro SAPAT préparent leur départ',
    summary:
      'Grâce au réseau MFR et au soutien Erasmus+, nos élèves partent découvrir les pratiques d’accueil et de services aux personnes chez nos partenaires européens.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Général',
    question: 'Qu’est-ce qu’une Maison Familiale Rurale (MFR) ?',
    answer:
      'Une MFR est un établissement associatif sous contrat avec l’État qui forme par alternance. Elle repose sur trois piliers : l’alternance entre semaines à la MFR et semaines en entreprise, un accompagnement personnalisé dans des classes à taille humaine (15 à 20 élèves), et une vie de groupe éducative.',
  },
  {
    id: 'faq-2',
    category: 'Général',
    question: 'Est-ce que la MFR est réservée aux jeunes en difficulté scolaire ?',
    answer:
      'Pas du tout ! Choisir la MFR, c’est choisir une pédagogie vivante et concrète. L’alternance s’adresse à tous les jeunes qui ont envie de comprendre à quoi servent les cours, de découvrir le monde professionnel rapidement et de gagner en maturité.',
  },
  {
    id: 'faq-3',
    category: 'Alternance',
    question: 'Aidez-vous les jeunes à trouver leurs stages ou leur contrat d’apprentissage ?',
    answer:
      'Oui. Nous ne laissons jamais une famille seule dans ses recherches : ateliers CV et entretiens, mise en relation avec notre réseau de plus de 120 entreprises et structures partenaires de la Manche, et visites régulières sur les lieux de stage.',
  },
  {
    id: 'faq-4',
    category: 'Alternance',
    question: 'Quelle est la différence entre voie scolaire en alternance et apprentissage ?',
    answer:
      'En voie scolaire (4e/3e, 2nde Bac Pro…), le jeune a le statut scolaire et effectue de nombreux stages variés pour découvrir des métiers. En apprentissage (CAP AEPE, Bac Pro dès la 1re, DE Auxiliaire de Puériculture), l’apprenant signe un contrat de travail, perçoit un salaire mensuel et sa formation est prise en charge par l’OPCO.',
  },
  {
    id: 'faq-5',
    category: 'Internat',
    question: 'L’internat est-il obligatoire ? Comment s’organisent les soirées ?',
    answer:
      'L’internat est vivement conseillé pour les 4e/3e et Bac Pro car il crée une belle entraide et évite la fatigue des trajets, mais la demi-pension reste possible selon la situation familiale. Le soir, les jeunes profitent d’une étude accompagnée, d’un dîner cuisiné sur place et d’animations (sport, jeux, sorties).',
  },
  {
    id: 'faq-6',
    category: 'Inscription',
    question: 'Comment se déroule l’inscription à la MFR de Saint-Sauveur-Villages ?',
    answer:
      'L’inscription ne passe pas uniquement par des notes : elle débute toujours par un rendez-vous individuel en famille avec la direction pour faire connaissance, visiter les locaux et vérifier ensemble que la formation correspond bien au projet du jeune.',
  },
];

export const INTERNSHIP_CALENDAR = [
  {
    formation: '4e & 3e d’Orientation',
    rhythm: '1 sem. MFR / 1 à 2 sem. entreprise',
    period: 'Septembre à Juin (18–20 semaines/an)',
    sectors: 'Tous secteurs : artisanat, commerce, petite enfance, agricole, services, mécanique…',
    status: 'Convention de stage scolaire (gratuite)',
  },
  {
    formation: 'Bac Pro SAPAT',
    rhythm: '2 sem. MFR / 2 sem. structure',
    period: 'Septembre à Juin (20 semaines/an)',
    sectors: 'Crèches, écoles, EHPAD, aide à domicile, collectivités, associations, tourisme',
    status: 'Stage scolaire ou Contrat d’apprentissage',
  },
  {
    formation: 'CAP AEPE Petite Enfance',
    rhythm: '1 sem. MFR / 2 sem. employeur',
    period: 'Septembre à Juin (parcours 10 mois ou 2 ans)',
    sectors: 'Crèches, micro-crèches, écoles maternelles, ALSH, MAM',
    status: 'Contrat d’apprentissage (rémunéré) ou stage pro',
  },
  {
    formation: 'DE Auxiliaire de Puériculture',
    rhythm: 'Blocs IFAP + Stages / Employeur',
    period: 'Année complète (12 à 18 mois)',
    sectors: 'Maternités, pédiatrie, crèches, PMI, structures handicap',
    status: 'Contrat d’apprentissage ou convention clinique',
  },
];

export const ACCENT_STYLES: Record<
  AccentTone,
  { badge: string; bar: string; border: string; text: string; lightBg: string }
> = {
  sauge: {
    badge: 'bg-[#EDF5F0] text-[#224B38] border-[#C5DFD0]',
    bar: 'bg-[#2F634A]',
    border: 'border-[#C5DFD0]',
    text: 'text-[#2F634A]',
    lightBg: 'bg-[#EDF5F0]',
  },
  ardoise: {
    badge: 'bg-[#ECF2F7] text-[#203B50] border-[#C4D6E5]',
    bar: 'bg-[#2B4C65]',
    border: 'border-[#C4D6E5]',
    text: 'text-[#2B4C65]',
    lightBg: 'bg-[#ECF2F7]',
  },
  terracotta: {
    badge: 'bg-[#FBF0EC] text-[#7E341D] border-[#ECC8BC]',
    bar: 'bg-[#A44A2F]',
    border: 'border-[#ECC8BC]',
    text: 'text-[#A44A2F]',
    lightBg: 'bg-[#FBF0EC]',
  },
  prune: {
    badge: 'bg-[#F3EFF7] text-[#452F53] border-[#D7C8E2]',
    bar: 'bg-[#5A3F6B]',
    border: 'border-[#D7C8E2]',
    text: 'text-[#5A3F6B]',
    lightBg: 'bg-[#F3EFF7]',
  },
  ocre: {
    badge: 'bg-[#FBF7EE] text-[#6E4F14] border-[#E6D19F]',
    bar: 'bg-[#CEAB5D]',
    border: 'border-[#E6D19F]',
    text: 'text-[#8B651B]',
    lightBg: 'bg-[#FBF7EE]',
  },
};
