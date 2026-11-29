import professional from "@/assets/formations-professionnelles.jpeg.asset.json";
import administrative from "@/assets/formations-administratives.jpeg.asset.json";
import programmes from "@/assets/programmes-formation.jpeg.asset.json";
import projects from "@/assets/gestion-projets.jpeg.asset.json";

export type PosterProgramme = {
  topics: string[];
  source: string;
  duration?: string;
  historicalStart?: string;
};
const languageTopics = [
  "Communication générale et professionnelle",
  "Préparation aux examens",
  "Échanges culturels",
  "Amélioration des opportunités académiques et professionnelles",
];
export const posterProgrammes: Record<string, PosterProgramme> = {
  "anglais-general-professionnel": {
    topics: languageTopics,
    source: professional.url,
    duration: "6 mois",
    historicalStart: "1 novembre 2026",
  },
  "francais-general-professionnel": {
    topics: languageTopics,
    source: professional.url,
    duration: "6 mois",
    historicalStart: "1 novembre 2026",
  },
  "arabe-conversation": {
    topics: languageTopics,
    source: professional.url,
    duration: "6 mois",
    historicalStart: "1 novembre 2026",
  },
  "chinois-general-affaires": {
    topics: languageTopics,
    source: professional.url,
    duration: "6 mois",
    historicalStart: "1 novembre 2026",
  },
  "word-excel-powerpoint": {
    topics: ["Word", "Excel", "PowerPoint", "Access"],
    source: programmes.url,
  },
  "gestion-ressources-humaines": {
    topics: [
      "Recrutement et intégration",
      "Gestion des compétences",
      "Évaluation du personnel",
      "Motivation et fidélisation",
    ],
    source: administrative.url,
  },
  "comptabilite-sage-100": { topics: ["Sage 100 Comptabilité"], source: programmes.url },
  "developpement-web": {
    topics: [
      "Développement web (Full Stack) : Front-end, Back-end, Bases de données",
      "Développement web et mobile App : HTML, CSS, JavaScript",
      "Développement web moderne",
      "Flutter / Applications mobiles",
      "Projets pratiques",
    ],
    source: professional.url,
    duration: "3 mois",
    historicalStart: "10 novembre 2026",
  },
};
export const additionalPosterCourses = [
  {
    slug: "informatique-base-francais",
    title: "Informatique de base (Français)",
    domain: "informatique",
    topics: [
      "Utilisation de l’ordinateur",
      "Windows, Internet",
      "Word, Excel, PowerPoint",
      "Gestion des fichiers",
    ],
    duration: "1 mois",
    historicalStart: "5 novembre 2026",
    source: professional.url,
  },
  {
    slug: "informatique-base-arabe",
    title: "Informatique de base (Arabe)",
    domain: "informatique",
    topics: [
      "مبادئ استخدام الحاسوب",
      "نظام ويندوز والإنترنت",
      "برامج أوفيس (وورد، إكسل، باوربوينت)",
      "إدارة الملفات",
    ],
    duration: "1 mois",
    historicalStart: "5 novembre 2026",
    source: professional.url,
  },
  {
    slug: "design-graphique-montage-video",
    title: "Design graphique et montage vidéo",
    domain: "informatique",
    topics: ["Concevoir", "Créer", "Monter"],
    source: programmes.url,
  },
  {
    slug: "cybersecurite",
    title: "Cybersécurité",
    domain: "informatique",
    topics: ["Sécurité des réseaux", "Protection des systèmes", "Sécurité des données"],
    source: programmes.url,
  },
  {
    slug: "gestion-planification-temps",
    title: "Gestion et planification du temps",
    domain: "management",
    topics: [
      "Organisation personnelle",
      "Gestion des priorités",
      "Productivité au travail",
      "Outils et techniques pratiques",
    ],
    source: administrative.url,
  },
  {
    slug: "droit-du-travail",
    title: "Droit du travail",
    domain: "management",
    topics: [
      "Bases du droit du travail",
      "Contrats et obligations",
      "Droits et devoirs des salariés",
      "Réglementation à Djibouti",
      "Droit du travail et gestion des ressources humaines : cas pratiques et études de cas",
    ],
    duration: "5 jours",
    historicalStart: "5 novembre 2026",
    source: administrative.url,
  },
  {
    slug: "strategie-gestion-entreprise",
    title: "Stratégie de gestion d’entreprise",
    domain: "management",
    topics: [
      "Planification stratégique",
      "Gestion de projet",
      "Analyse et prise de décision",
      "Développement et croissance",
    ],
    source: administrative.url,
  },
  {
    slug: "preparation-emploi-entretien",
    title: "Préparation à l’emploi et réussite à l’entretien d’embauche",
    domain: "management",
    topics: [
      "Préparation du CV et lettre de motivation",
      "Techniques d’entretien d’embauche",
      "Comment se présenter et convaincre",
      "Simulation d’entretien et conseils pratiques",
    ],
    duration: "4 jours",
    historicalStart: "10 novembre 2026",
    source: professional.url,
  },
  {
    slug: "developpement-personnel-professionnel",
    title: "Développement personnel et professionnel",
    domain: "management",
    topics: [
      "Confiance en soi",
      "Gestion du temps",
      "Communication efficace",
      "Leadership et motivation",
    ],
    duration: "5 jours",
    historicalStart: "5 novembre 2026",
    source: professional.url,
  },
  {
    slug: "comptabilite-gestion-financiere",
    title: "Comptabilité et gestion financière",
    domain: "finance",
    topics: ["Excel Comptabilité", "Sage 100 Comptabilité", "Sage 100 RH & Paie"],
    source: programmes.url,
  },
] as const;
export const managementTopics = [
  "Ressources humaines",
  "Prise de parole en public",
  "Service client",
  "Communication professionnelle",
  "Gestion du temps",
  "Planification stratégique",
];
export const projectInformation = {
  topics: ["Planifier", "Organiser", "Piloter vos projets"],
  durationWeeks: 3,
  sessionsPerWeek: 2,
  registrationFeeFDJ: 3000,
  tuitionFree: true,
  source: projects.url,
};
