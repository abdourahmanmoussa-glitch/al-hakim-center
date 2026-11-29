import langues from "@/assets/langues.webp.asset.json";
import management from "@/assets/management.webp.asset.json";
import informatique from "@/assets/informatique.webp.asset.json";
import finance from "@/assets/finance.webp.asset.json";
import gratuit from "@/assets/formations-gratuites.jpeg.asset.json";
import professionnel from "@/assets/formations-professionnelles.jpeg.asset.json";
import administratif from "@/assets/formations-administratives.jpeg.asset.json";
import projets from "@/assets/gestion-projets.jpeg.asset.json";
import programmes from "@/assets/programmes-formation.jpeg.asset.json";
import calendrier from "@/assets/calendrier-formations.jpeg.asset.json";
import gratuiteImage from "@/assets/actualite-gratuite.png.asset.json";
import makoImage from "@/assets/directrice-mako.png.asset.json";
import anglaisImage from "@/assets/inscriptions-anglais.png.asset.json";
import salle from "@/assets/salle-balbala.jpeg.asset.json";
import formationSalle from "@/assets/formation-en-salle.jpeg.asset.json";
import groupe from "@/assets/groupe-apprenants.jpeg.asset.json";
import accompagnement from "@/assets/accompagnement-apprenantes.jpeg.asset.json";
import accueil from "@/assets/accueil-apprenantes.jpeg.asset.json";
import { additionalPosterCourses, posterProgrammes, projectInformation } from "./poster-programmes";

export const centre = {
  name: "AL-HAKIM CENTER",
  phone: "+253 77 70 13 92",
  phoneHref: "tel:+25377701392",
  email: "info@alhakimcenter.com",
  emailHref: "mailto:info@alhakimcenter.com",
  whatsapp: "https://wa.me/25377701392",
  address: "Balbala, Avenue principale d’Arta",
  location: "À côté de GAX Assurance, Djibouti",
  maps: "https://www.google.com/maps/search/?api=1&query=AL-HAKIM+CENTER+Balbala+Djibouti",
};
export const locales = [
  { code: "FR", available: true },
  { code: "EN", available: false },
  { code: "AR", available: false },
];
export const primaryNav = [
  { title: "Accueil", to: "/" },
  { title: "Nos formations", to: "/formations" },
  { title: "Le centre", to: "/le-centre" },
  { title: "Entreprises", to: "/entreprises" },
  { title: "Contact", to: "/contact" },
] as const;
export const secondaryNav = [
  { title: "Courses", to: "/courses" },
  { title: "Compétences", to: "/competences" },
  { title: "Skill Assessment", to: "/skill-assessment" },
  { title: "Businesses", to: "/businesses" },
  { title: "Certifications", to: "/certifications" },
  { title: "Blog", to: "/blog" },
] as const;
export const domains = [
  { id: "langues", title: "Langues", message: "Ouvrez-vous au monde.", image: langues.url },
  {
    id: "management",
    title: "Management & affaires",
    message: "Donnez de l’élan à vos projets.",
    image: management.url,
  },
  {
    id: "informatique",
    title: "Informatique & technologie",
    message: "Prenez une longueur d’avance.",
    image: informatique.url,
  },
  {
    id: "finance",
    title: "Comptabilité & finance",
    message: "Transformez les chiffres en décisions.",
    image: finance.url,
  },
] as const;
export type DomainId = (typeof domains)[number]["id"];
export const institutional = {
  introduction:
    "AL-HAKIM CENTER est un projet de centre de formation dédié au développement des compétences linguistiques, professionnelles et numériques. Notre ambition : rendre l’apprentissage utile, accessible et directement applicable.",
  mission:
    "Accompagner les individus et les organisations dans l’acquisition de compétences qui ouvrent de nouvelles perspectives.",
  hero: "Des langues aux compétences numériques, construisez votre avenir avec des formations pratiques, pensées pour le monde professionnel à Djibouti.",
};
export const gallery = [
  { image: salle.url, title: "La salle de formation à Balbala" },
  { image: formationSalle.url, title: "Une formation au centre" },
  { image: groupe.url, title: "Les apprenants au centre" },
  { image: accompagnement.url, title: "Un accompagnement de proximité" },
  { image: accueil.url, title: "À l’écoute des apprenants" },
];
export type Course = {
  slug: string;
  title: string;
  domain: DomainId;
  level: string;
  format: string;
  description: string;
  themes: number;
  upcoming?: boolean;
};
export const courses: Course[] = [
  {
    slug: "anglais-general-professionnel",
    title: "Anglais général & professionnel",
    domain: "langues",
    level: "Débutant à avancé",
    format: "Présentiel",
    description:
      "Trouvez les mots pour échanger, travailler et vous ouvrir de nouvelles perspectives.",
    themes: 4,
  },
  {
    slug: "word-excel-powerpoint",
    title: "Word, Excel & PowerPoint",
    domain: "informatique",
    level: "Tous niveaux",
    format: "Présentiel",
    description: "Les outils essentiels pour gagner en autonomie et en efficacité au travail.",
    themes: 4,
  },
  {
    slug: "gestion-ressources-humaines",
    title: "Gestion des ressources humaines",
    domain: "management",
    level: "Tous niveaux",
    format: "Présentiel",
    description:
      "Développez les compétences pour accompagner les personnes et structurer une équipe.",
    themes: 4,
  },
  {
    slug: "comptabilite-sage-100",
    title: "Comptabilité avec Sage 100",
    domain: "finance",
    level: "Tous niveaux",
    format: "Présentiel",
    description: "Passez de la théorie à la pratique avec un logiciel de gestion professionnel.",
    themes: 4,
  },
  {
    slug: "francais-general-professionnel",
    title: "Français général & professionnel",
    domain: "langues",
    level: "Débutant à avancé",
    format: "Présentiel",
    description: "Exprimez vos idées avec aisance, dans la vie quotidienne comme au travail.",
    themes: 4,
  },
  {
    slug: "arabe-conversation",
    title: "Arabe & conversation",
    domain: "langues",
    level: "Débutant à avancé",
    format: "Présentiel",
    description: "Découvrez la langue arabe avec une progression adaptée.",
    themes: 4,
  },
  {
    slug: "chinois-general-affaires",
    title: "Chinois général & des affaires",
    domain: "langues",
    level: "Débutant à avancé",
    format: "Présentiel",
    description:
      "Faites vos premiers pas en chinois et développez votre communication professionnelle.",
    themes: 4,
  },
  {
    slug: "developpement-web",
    title: "Développement web",
    domain: "informatique",
    level: "Tous niveaux",
    format: "Présentiel",
    description: "Comprenez les bases du web et apprenez à donner vie à un projet numérique.",
    themes: 4,
    upcoming: true,
  },
] satisfies Course[];
courses.push(
  ...additionalPosterCourses.map((course) => ({
    slug: course.slug,
    title: course.title,
    domain: course.domain,
    level: "À confirmer",
    format: "À confirmer",
    description: course.topics.join(" · "),
    themes: course.topics.length,
  })),
);
for (const course of additionalPosterCourses) {
  posterProgrammes[course.slug] = {
    topics: [...course.topics],
    source: course.source,
    ...("duration" in course ? { duration: course.duration } : {}),
    ...("historicalStart" in course ? { historicalStart: course.historicalStart } : {}),
  };
}
courses.push({
  slug: "gestion-des-projets",
  title: "Gestion des projets",
  domain: "management",
  level: "Tous niveaux",
  format: "À confirmer",
  description:
    "Maîtrisez les méthodes et outils pour planifier, organiser et piloter vos projets avec succès !",
  themes: 3,
});
posterProgrammes["gestion-des-projets"] = {
  topics: projectInformation.topics,
  source: projectInformation.source,
  duration: "3 semaines",
};
export function filterCourses(domain: string) {
  return domain === "tous" ? courses : courses.filter((course) => course.domain === domain);
}
export const publications = [
  {
    slug: "formation-gratuite",
    title: "Formation gratuite",
    image: gratuiteImage.url,
    summary:
      "AL-HAKIM CENTER s’engage auprès de la jeunesse djiboutienne en proposant des formations gratuites pour développer des compétences utiles au monde professionnel.",
    body: "Vous êtes étudiant, jeune diplômé ou à la recherche d’un emploi ? Renforcez vos connaissances en bureautique, comptabilité et management grâce à un apprentissage pratique, accompagné par des formateurs expérimentés. Apprenez à utiliser Word, Excel, PowerPoint et Access, découvrez les outils de comptabilité et de gestion Sage 100, et développez vos capacités en communication professionnelle, ressources humaines, service client et gestion du temps. Gagnez en autonomie, prenez confiance en vos capacités et préparez vos prochaines étapes professionnelles. Inscrivez-vous pour découvrir les formations proposées et recevoir les informations sur les sessions.",
  },
  {
    slug: "nomination-mako-mohamed-bouh",
    title:
      "Nomination officielle de Madame Mako Mohamed Bouh au poste de Directrice Générale d’AL-HAKIM CENTER",
    image: makoImage.url,
    summary:
      "AL-HAKIM CENTER annonce officiellement la nomination de Madame Mako Mohamed Bouh au poste de Directrice Générale.",
    body: "Forte de son expérience et de son engagement pour l’éducation, elle aura pour mission de renforcer la qualité des formations, de développer les compétences des jeunes et de favoriser leur insertion professionnelle à Djibouti.",
  },
  {
    slug: "inscriptions-anglais",
    title: "Les inscriptions sont ouvertes : apprenez l’anglais avec AL-HAKIM Center !",
    image: anglaisImage.url,
    summary: "AL-HAKIM Center ouvre les inscriptions aux cours d’anglais général et professionnel.",
    body: "Évaluez votre niveau grâce à un test de positionnement et rejoignez un parcours adapté à vos besoins.",
  },
  {
    slug: "formations-professionnelles",
    title: "Formations professionnelles",
    image: professionnel.url,
    summary: "Découvrez les formations professionnelles d’AL-HAKIM CENTER.",
  },
  {
    slug: "formations-administratives",
    title: "Formations administratives",
    image: administratif.url,
    summary:
      "Gestion des ressources humaines, gestion et planification du temps, droit du travail.",
  },
  {
    slug: "nos-programmes",
    title: "Nos programmes de formation",
    image: programmes.url,
    summary: "Langues, management, informatique, comptabilité et finance.",
  },
  {
    slug: "formations-gratuites",
    title: "Formations gratuites",
    image: gratuit.url,
    summary:
      "Communication du centre : formations gratuites pour les jeunes de Djibouti. Disponibilité à confirmer auprès du centre.",
  },
  {
    slug: "gestion-de-projets",
    title: "Formation en gestion des projets",
    image: projets.url,
    summary: "Retrouvez la présentation de la formation en gestion des projets.",
  },
  {
    slug: "calendrier-formations",
    title: "Calendrier des formations",
    image: calendrier.url,
    summary:
      "Retrouvez le calendrier communiqué par AL-HAKIM CENTER pour novembre 2026. Les prochaines sessions sont à confirmer auprès du centre.",
  },
] satisfies { slug: string; title: string; image: string; summary: string; body?: string }[];
export function pageHead(title: string, description: string) {
  const fullTitle = `${title} | AL-HAKIM CENTER`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
