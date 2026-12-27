import type { Localized } from '../i18n'

const L = (fr: string, en: string): Localized => ({ fr, en })

export const CONTACT = {
  name: 'Achraf Gasbi',
  email: 'gasbi.achraf@gmail.com',
  academicEmail: 'achraf_gasbi@um5.ac.ma',
  phone: '+212 6 89 22 61 37',
  whatsapp: '212689226137',
  city: L('Casablanca · Rabat, Maroc', 'Casablanca · Rabat, Morocco'),
  linkedin: 'https://www.linkedin.com/in/achraf-gasbi-02210823a/',
  github: 'https://github.com/Gasbiachraf',
  orcid: 'https://orcid.org/0009-0001-9206-3054',
  orcidId: '0009-0001-9206-3054',
  cvDev: '/cv/CV_Achraf_GASBI_Developpeur_Web.pdf',
  cvMeca: '/cv/CV_Achraf_GASBI_Ingenieur_Mecanique.pdf',
}

export const LANGUAGES = [
  { name: L('Arabe', 'Arabic'), level: L('langue maternelle', 'native') },
  { name: L('Français', 'French'), level: L('courant', 'fluent') },
  { name: L('Anglais', 'English'), level: L('professionnel (lecture et rédaction scientifiques)', 'professional (scientific reading and writing)') },
]

/* ───────────────────────────── Web development ───────────────────────────── */

export const DEV_STACK: { group: Localized; items: string[] }[] = [
  { group: L('Front-end', 'Front-end'), items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML / CSS', 'Bootstrap', 'React Router'] },
  { group: L('Back-end', 'Back-end'), items: ['Laravel', 'PHP', 'MySQL', 'Inertia.js', 'REST APIs'] },
  { group: L('Outillage & qualité', 'Tooling & quality'), items: ['Vite', 'Vitest', 'Git / GitHub', 'Vercel', 'i18n FR · AR (RTL) · EN', 'Accessibilité (WCAG)'] },
  { group: L('Données', 'Data'), items: ['Python', 'Pandas', 'MATLAB'] },
]

export const TV2M = {
  company: '2M TV',
  role: L('Développeur web — service planning', 'Web developer — planning department'),
  contracts: [
    { type: L('Stage', 'Internship'), period: L('août – octobre 2024', 'August – October 2024') },
    { type: L('CDD', 'Fixed-term contract'), period: L('octobre 2024 – janvier 2025', 'October 2024 – January 2025') },
  ],
  pitch: L(
    'Création d’une plateforme interne de gestion pour le service planning : des émissions aux équipes, au matériel et aux coûts.',
    'Built an internal management platform for the planning department: from TV programmes to crews, equipment and costs.',
  ),
  points: [
    L('Gestion des émissions et de leurs bons de travail, de la planification à la clôture', 'Management of TV programmes and their work orders, from planning to completion'),
    L('Affectation du personnel par métier et inventaire du matériel par catégorie', 'Staff assignment by job role and equipment inventory by category'),
    L('Calcul des volumes horaires et des coûts, avec export PDF', 'Hourly volume and cost calculation, with PDF export'),
    L('Tableau de bord avec graphiques mensuels et annuels', 'Dashboard with monthly and yearly charts'),
  ],
  stack: ['Laravel 11', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS', 'JavaScript', 'ApexCharts', 'DomPDF'],
}

export interface Showcase {
  id: string
  name: string
  url: string
  image: string
  sector: Localized
  pitch: Localized
  highlights: Localized[]
}

export const SHOWCASES: Showcase[] = [
  {
    id: 'adventures',
    name: 'Rif Adventures',
    url: 'https://rif-adventures.vercel.app/fr',
    image: 'rif-adventures',
    sector: L('Excursions en mer & plongée', 'Boat trips & diving'),
    pitch: L('Transformer un touriste sur mobile en demande de réservation qualifiée.', 'Turn a tourist on mobile into a qualified booking request.'),
    highlights: [
      L('Activités filtrables par type et par durée', 'Activities filterable by type and duration'),
      L('Demande avec date et taille du groupe, puis WhatsApp pré-rempli', 'Request with date and group size, then a pre-filled WhatsApp message'),
      L('Barre d’action fixe sur mobile', 'Sticky mobile call-to-action bar'),
    ],
  },
  {
    id: 'business-desk',
    name: 'Rif Business Desk',
    url: 'https://rif-business-desk.vercel.app/fr',
    image: 'rif-business-desk',
    sector: L('Création d’entreprise & domiciliation', 'Company formation & registered office'),
    pitch: L('Inspirer confiance et obtenir une demande de consultation qualifiée.', 'Build trust and capture a qualified consultation request.'),
    highlights: [
      L('Trilingue FR / AR / EN avec arabe en RTL complet', 'Trilingual FR / AR / EN with full right-to-left Arabic'),
      L('Outil d’orientation : situation + projet → service conseillé', 'Guidance tool: situation + project → recommended service'),
      L('Formulaire de consultation en 3 étapes avec barre de progression', '3-step consultation form with progress bar'),
    ],
  },
  {
    id: 'academy',
    name: 'Rif Academy',
    url: 'https://rif-academy.vercel.app/fr',
    image: 'rif-academy',
    sector: L('Centre de formation', 'Training centre'),
    pitch: L('Aider un apprenant, ou un parent, à trouver la bonne formation.', 'Help a learner, or a parent, find the right course.'),
    highlights: [
      L('Recherche et filtres combinables synchronisés dans l’URL', 'Search and combinable filters synced to the URL'),
      L('Sessions calculées à partir de la date du jour : jamais de date passée', 'Sessions computed from today: never a past date'),
      L('Champs parent / tuteur obligatoires si l’apprenant est mineur', 'Parent / guardian fields required for minors'),
    ],
  },
  {
    id: 'autocare',
    name: 'Rif AutoCare',
    url: 'https://rif-autocare.vercel.app/fr',
    image: 'rif-autocare',
    sector: L('Garage & detailing automobile', 'Car repair & detailing'),
    pitch: L('Obtenir une demande de devis précise en moins d’une minute.', 'Get a precise quote request in under a minute.'),
    highlights: [
      L('Onglets de services accessibles au clavier', 'Keyboard-accessible service tabs'),
      L('Slider avant / après et lightbox', 'Before / after slider and lightbox'),
      L('Devis en 4 étapes avec vérification de photo (5 Mo max.)', '4-step quote with photo check (5 MB max.)'),
    ],
  },
]

export const SHOWCASE_STACK = ['React 19', 'TypeScript', 'Tailwind CSS 4', 'Vite', 'Vitest', 'Vercel']

export interface Project {
  name: Localized
  text: Localized
  image: string
  url: string
  code?: boolean
}

export const EARLIER_PROJECTS: Project[] = [
  { name: L('EvenXt — billetterie d’événements', 'EvenXt — event ticketing'), text: L('Achat de billets avec code QR, contrôle des entrées, espaces organisateur et administrateur. Refait en 2026 avec Laravel 13.', 'Tickets with QR codes, entry checks, organizer and admin areas. Rebuilt in 2026 with Laravel 13.'), image: 'evenext-2026', url: 'https://github.com/Gasbiachraf/Evenext', code: true },
  { name: L('Boutique de jouets pour bébé', 'Baby toys store'), text: L('Jouets choisis selon l’âge, filtres, favoris, panier et commande simulée. Refait en 2026 en React et TypeScript.', 'Toys picked by age, filters, favourites, cart and simulated checkout. Rebuilt in 2026 with React and TypeScript.'), image: 'toys-2026', url: 'https://baby-toys-store.vercel.app/' },
  { name: L('Lions Resto — restaurant', 'Lions Resto — restaurant'), text: L('Réservation sur le plan de la salle et carte filtrable par régime et allergène. Refait en 2026 en React et TypeScript.', 'Booking on the floor plan and a menu filtered by diet and allergen. Rebuilt in 2026 with React and TypeScript.'), image: 'resto-2026', url: 'https://github.com/Gasbiachraf/Lions_Resto', code: true },
  { name: L('Fashe — boutique de mode', 'Fashe — fashion store'), text: L('Catalogue filtrable, page article, panier et commande simulée. Refait en 2026 en React et TypeScript.', 'Filterable catalogue, product pages, cart and simulated checkout. Rebuilt in 2026 with React and TypeScript.'), image: 'fashe', url: 'https://storefash.vercel.app/' },
  { name: L('Mediplus', 'Mediplus'), text: L('Prise de rendez-vous médical : créneaux par médecin, confirmation et export vers l’agenda.', 'Medical booking: times by doctor, confirmation and calendar export.'), image: 'mediplus-2026', url: 'https://mediplusag.netlify.app/' },
  { name: L('Crypto AG — suivi des cryptomonnaies', 'Crypto AG — crypto tracker'), text: L('Cours en direct, graphiques, favoris et convertisseur. Refait en 2026 en React et TypeScript.', 'Live prices, charts, favourites and a converter. Rebuilt in 2026 with React and TypeScript.'), image: 'crypto-ag', url: 'https://currency-app-weld.vercel.app/' },
]

/* ───────────────────────────── Mechanical engineering ───────────────────────────── */

export const THESIS = {
  title: L(
    'Flambage et post-flambage des plaques en matériaux à gradient fonctionnel (FGM)',
    'Buckling and post-buckling of functionally graded material (FGM) plates',
  ),
  summary: L(
    'Modéliser la stabilité de plaques dont les propriétés varient continûment dans l’épaisseur, de la céramique au métal. Les équations non linéaires (von Kármán, théories de cisaillement FSDT et HSDT) sont résolues par une approche hybride Méthode Asymptotique Numérique / Éléments Finis, implémentée dans un code MATLAB développé pour la thèse, avec une extension vers les méthodes sans maillage.',
    'Modelling the stability of plates whose properties vary continuously through the thickness, from ceramic to metal. The nonlinear equations (von Kármán, FSDT and HSDT shear theories) are solved with a hybrid Asymptotic Numerical Method / Finite Element approach, implemented in a MATLAB code written for the thesis, with an extension towards meshless methods.',
  ),
  lab: L('Laboratoire M2SM — Modélisation des Structures et Systèmes Mécaniques', 'M2SM Lab — Modeling of Mechanical Structures and Systems'),
  school: L('ENSAM Rabat · Université Mohammed V de Rabat', 'ENSAM Rabat · Mohammed V University of Rabat'),
  doctoral: L('Doctorat en sciences de l’ingénieur — CEDoc ST2I, depuis 2024', 'PhD in engineering sciences — ST2I doctoral centre, since 2024'),
}

export const METHODS: { name: Localized; text: Localized }[] = [
  { name: L('Méthode Asymptotique Numérique (MAN)', 'Asymptotic Numerical Method (ANM)'), text: L('Suit les chemins d’équilibre par séries de Taylor et détecte les bifurcations sans les difficultés de convergence de Newton–Raphson.', 'Traces equilibrium paths with Taylor series and detects bifurcations without Newton–Raphson convergence issues.') },
  { name: L('Éléments finis (MEF)', 'Finite elements (FEM)'), text: L('Discrétisation des plaques, notamment par éléments quadrilatéraux à 8 nœuds (Q8).', 'Plate discretisation, notably with 8-node quadrilateral (Q8) elements.') },
  { name: L('Théories de plaques FSDT / HSDT', 'FSDT / HSDT plate theories'), text: L('Cisaillement transverse du premier ordre (Reissner–Mindlin) et d’ordre supérieur, non-linéarité de von Kármán.', 'First-order (Reissner–Mindlin) and higher-order transverse shear, von Kármán nonlinearity.') },
  { name: L('Méthodes sans maillage', 'Meshless methods'), text: L('Approximations MLS / RPIM étudiées pour la suite de la thèse.', 'MLS / RPIM approximations studied for the next stage of the thesis.') },
]

export const MECA_TOOLS = ['MATLAB', 'ABAQUS CAE', 'CATIA V5', 'ANSYS', 'Fortran', 'Code EVE', 'LaTeX']

export type TalkKind = 'oral' | 'poster' | 'chapter'

export interface Talk {
  date: string
  dateLabel: Localized
  event: string
  eventLong: Localized
  place: Localized
  kind: TalkKind
  title: string
  authors: string
}

const TEAM = 'A. Gasbi, A. Dahmani, H. Chaabani, L. Boutahar, K. El Bikri'

export const TALKS: Talk[] = [
  {
    date: '2026-05-19',
    dateLabel: L('19–21 mai 2026', '19–21 May 2026'),
    event: 'ICAMSEE 2026',
    eventLong: L('Conférence internationale — actes Springer', 'International conference — Springer proceedings'),
    place: L('Ifrane, Maroc', 'Ifrane, Morocco'),
    kind: 'chapter',
    title: 'Numerical Investigation of the Stability and Post-Buckling Paths of FGM Plates based on a Higher-Order Shear Deformation Theory',
    authors: TEAM,
  },
  {
    date: '2026-04-15',
    dateLabel: L('15–17 avril 2026', '15–17 April 2026'),
    event: 'CPI 2026',
    eventLong: L('Conférence internationale', 'International conference'),
    place: L('Fès, Maroc', 'Fez, Morocco'),
    kind: 'oral',
    title: 'Nonlinear Stability and Post-Buckling Paths of Functionally Graded Material Plates: A First-Order Shear Deformation Theory and Hybrid Solution Approach',
    authors: TEAM,
  },
  {
    date: '2025-11-03',
    dateLabel: L('3–5 novembre 2025', '3–5 November 2025'),
    event: 'IOCM 2025 (MDPI)',
    eventLong: L('4th International Online Conference on Materials', '4th International Online Conference on Materials'),
    place: L('En ligne', 'Online'),
    kind: 'poster',
    title: 'Nonlinear buckling analysis of FGM plates based on First-Order Shear Deformation Theory using the Asymptotic Numerical Method',
    authors: TEAM,
  },
  {
    date: '2025-11-01',
    dateLabel: L('1–6 novembre 2025', '1–6 November 2025'),
    event: 'MoSiMMA-2',
    eventLong: L('2nd Moroccan-Sino Meeting on Materials & Applications', '2nd Moroccan-Sino Meeting on Materials & Applications'),
    place: L('Maroc', 'Morocco'),
    kind: 'poster',
    title: 'Nonlinear buckling analysis of FGM plates based on First-Order Shear Deformation Theory using the Asymptotic Numerical Method',
    authors: TEAM,
  },
  {
    date: '2025-06-25',
    dateLabel: L('25 juin 2025', '25 June 2025'),
    event: 'JST-3',
    eventLong: L('3e Journée scientifique et technique — laboratoire M2S2I', '3rd Scientific and Technical Day — M2S2I lab'),
    place: L('ENSET Mohammedia', 'ENSET Mohammedia'),
    kind: 'oral',
    title: 'Analyse non linéaire du flambage des plaques en FGM basée sur la théorie du cisaillement de premier ordre à l’aide de la méthode asymptotique numérique',
    authors: 'A. Gasbi, H. Chaabani, L. Boutahar',
  },
]

export const ORGANISED: { date: Localized; title: Localized }[] = [
  { date: L('21 janvier 2026', '21 January 2026'), title: L('Séminaire « Les matériaux fonctionnels » — organisation', 'Seminar “Functional materials” — organising team') },
  { date: L('24 mai 2025', '24 May 2025'), title: L('Journée de formation « Incertitudes de mesure », ENSAM Rabat — organisation', 'Training day “Measurement uncertainty”, ENSAM Rabat — organising team') },
]

export const RAM = {
  company: 'Royal Air Maroc',
  role: L('Stage de fin d’études — département ingénierie (structure)', 'Final-year internship — engineering department (structures)'),
  period: L('Février – juin 2023', 'February – June 2023'),
  points: [
    L('Projet : peinture des ailes du B787-8 Dreamliner — impact des UV et réparation composite.', 'Project: B787-8 Dreamliner wing paint — UV impact and composite repair.'),
    L('Recherche approfondie sur les matériaux composites dans l’aviation moderne.', 'In-depth research on composite materials in modern aviation.'),
    L('Modélisation de l’aile sous CATIA V5 et simulation de l’effet du rayonnement UV sous ABAQUS.', 'Wing modelling in CATIA V5 and simulation of UV radiation effects in ABAQUS.'),
  ],
}

/* ───────────────────────────── Shared timeline ───────────────────────────── */

export type Track = 'dev' | 'meca'

export interface Step {
  period: string
  track: Track
  title: Localized
  place: Localized
  text?: Localized
}

export const TIMELINE: Step[] = [
  { period: '2026', track: 'dev', title: L('Série de démos « Rif » (4 sites)', '“Rif” demo series (4 sites)'), place: L('Innovatechs — agence web, Al Hoceima', 'Innovatechs — web agency, Al Hoceima'), text: L('Sites vitrines multilingues avec parcours de demande et tests.', 'Multilingual showcase sites with request flows and tests.') },
  { period: '2025 – 2026', track: 'meca', title: L('5 communications scientifiques', '5 conference contributions'), place: L('JST-3 · MoSiMMA-2 · IOCM 2025 · CPI 2026 · ICAMSEE 2026', 'JST-3 · MoSiMMA-2 · IOCM 2025 · CPI 2026 · ICAMSEE 2026') },
  { period: '2024 →', track: 'meca', title: L('Doctorat en sciences de l’ingénieur', 'PhD in engineering sciences'), place: L('Laboratoire M2SM, ENSAM Rabat — Université Mohammed V', 'M2SM Lab, ENSAM Rabat — Mohammed V University'), text: L('Flambage et post-flambage des plaques FGM.', 'Buckling and post-buckling of FGM plates.') },
  { period: '2024 – 2025', track: 'dev', title: L('Développeur web (stage puis CDD)', 'Web developer (internship, then fixed-term contract)'), place: L('2M TV — service planning', '2M TV — planning department'), text: L('Plateforme interne de gestion : émissions, bons de travail, équipes, matériel et coûts.', 'Internal management platform: programmes, work orders, crews, equipment and costs.') },
  { period: '2023 – 2024', track: 'dev', title: L('Formation développement web', 'Web development programme'), place: L('LionsGeek, Casablanca', 'LionsGeek, Casablanca'), text: L('HTML, CSS, JavaScript, PHP, React, Tailwind, Laravel — projets en équipe.', 'HTML, CSS, JavaScript, PHP, React, Tailwind, Laravel — team projects.') },
  { period: '2023', track: 'meca', title: L('Stage PFE — ingénierie structure', 'Final-year internship — structures'), place: L('Royal Air Maroc', 'Royal Air Maroc'), text: L('Aile du B787-8 : UV, composites, CATIA V5, ABAQUS.', 'B787-8 wing: UV, composites, CATIA V5, ABAQUS.') },
  { period: '2021 – 2023', track: 'meca', title: L('Master Mécanique Énergétique', 'Master’s in Mechanical & Energy Engineering'), place: L('Université Hassan II de Casablanca', 'Hassan II University of Casablanca'), text: L('Calcul de structures, simulation et modélisation : Fortran, MATLAB, Code EVE, ABAQUS.', 'Structural analysis, simulation and modelling: Fortran, MATLAB, Code EVE, ABAQUS.') },
  { period: '2020 – 2021', track: 'dev', title: L('Formation intelligence artificielle', 'Artificial intelligence programme'), place: L('GTS Académie', 'GTS Académie'), text: L('Python, MySQL, Pandas, mathématiques.', 'Python, MySQL, Pandas, mathematics.') },
  { period: '2018 – 2021', track: 'meca', title: L('Licence fondamentale — Sciences de la matière physique', 'Bachelor’s — Physical sciences'), place: L('Université Hassan II de Casablanca', 'Hassan II University of Casablanca') },
]

export const CERTIFICATIONS: { title: Localized; org: string; date: string }[] = [
  { title: L('Abaqus CAE : analyse statique et dynamique', 'Abaqus CAE: static and dynamic analysis'), org: 'Udemy', date: '2023' },
  { title: L('Conception assistée par ordinateur sur CATIA V5', 'Computer-aided design with CATIA V5'), org: 'Intégrale de formation & expertise', date: '2023' },
]
