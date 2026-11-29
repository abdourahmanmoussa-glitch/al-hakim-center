import { describe, expect, it } from "vitest";
import { centre, courses, filterCourses, locales } from "@/lib/content";
import { contactSchema, requestTypes } from "@/lib/contact-schema";
import { posterProgrammes, projectInformation } from "@/lib/poster-programmes";
describe("Règles AL-HAKIM CENTER", () => {
  it("conserve le téléphone officiel", () => {
    expect(centre.phone).toBe("+253 77 70 13 92");
    expect(centre.phoneHref).toBe("tel:+25377701392");
  });
  it("conserve l’e-mail officiel", () => {
    expect(centre.email).toBe("info@alhakimcenter.com");
  });
  it("conserve l’adresse officielle", () => {
    expect(centre.address).toBe("Balbala, Avenue principale d’Arta");
    expect(centre.location).toBe("À côté de GAX Assurance, Djibouti");
  });
  it("ne propose que le français tant que les traductions manquent", () => {
    expect(locales.filter((l) => l.available).map((l) => l.code)).toEqual(["FR"]);
  });
  it("conserve les huit formations vérifiables dans la vidéo", () => {
    expect(courses.slice(0, 8).map((c) => c.title)).toEqual([
      "Anglais général & professionnel",
      "Word, Excel & PowerPoint",
      "Gestion des ressources humaines",
      "Comptabilité avec Sage 100",
      "Français général & professionnel",
      "Arabe & conversation",
      "Chinois général & des affaires",
      "Développement web",
    ]);
  });
  it("filtre les formations par domaine", () => {
    expect(filterCourses("finance").map((c) => c.title)).toEqual([
      "Comptabilité avec Sage 100",
      "Comptabilité et gestion financière",
    ]);
    expect(filterCourses("informatique").map((c) => c.title)).toEqual([
      "Word, Excel & PowerPoint",
      "Développement web",
      "Informatique de base (Français)",
      "Informatique de base (Arabe)",
      "Design graphique et montage vidéo",
      "Cybersécurité",
    ]);
  });
  it("conserve le format présentiel et les quatre thèmes visibles", () => {
    expect(courses.slice(0, 8).every((c) => c.format === "Présentiel" && c.themes === 4)).toBe(
      true,
    );
  });
  it("conserve les 6 mois annoncés pour les langues", () => {
    expect(posterProgrammes["anglais-general-professionnel"]?.duration).toBe("6 mois");
  });
  it("conserve le mois annoncé pour l’informatique de base", () => {
    expect(posterProgrammes["informatique-base-francais"]?.duration).toBe("1 mois");
  });
  it("conserve les quatre jours annoncés pour la préparation à l’emploi", () => {
    expect(posterProgrammes["preparation-emploi-entretien"]?.duration).toBe("4 jours");
  });
  it("conserve les trois semaines de gestion des projets", () => {
    expect(projectInformation.durationWeeks).toBe(3);
  });
  it("conserve les deux séances hebdomadaires de gestion des projets", () => {
    expect(projectInformation.sessionsPerWeek).toBe(2);
  });
  it("conserve les frais d’inscription de gestion des projets sans les appliquer aux autres formations", () => {
    expect(projectInformation.registrationFeeFDJ).toBe(3000);
    expect(projectInformation.tuitionFree).toBe(true);
  });
  it("ne crée pas de cours sans une source d’affiche disponible", () => {
    expect(courses.length).toBe(19);
    expect(courses.every((c) => Boolean(posterProgrammes[c.slug]?.source))).toBe(true);
  });
  it("conserve le niveau débutant à avancé des quatre langues", () => {
    expect(filterCourses("langues").map((c) => c.level)).toEqual([
      "Débutant à avancé",
      "Débutant à avancé",
      "Débutant à avancé",
      "Débutant à avancé",
    ]);
  });
  it("accepte uniquement les trois types de demande prévus", () => {
    expect(requestTypes).toEqual(["Une formation", "Mon entreprise", "Une question"]);
    const base = {
      name: "Utilisateur Test",
      phone: "+253 77 70 13 92",
      email: "test@example.com",
      message: "Demande de renseignements.",
      token: "test",
      answer: "5",
      consent: true,
    };
    expect(contactSchema.safeParse({ ...base, request_type: "Autre" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...base, request_type: "Une formation" }).success).toBe(true);
  });
  it("exige le consentement au traitement de la demande", () => {
    const data = {
      name: "Utilisateur Test",
      phone: "+253 77 70 13 92",
      email: "test@example.com",
      request_type: "Une question",
      message: "Demande de renseignements.",
      token: "test",
      answer: "5",
    };
    expect(contactSchema.safeParse({ ...data, consent: false }).success).toBe(false);
    expect(contactSchema.safeParse({ ...data, consent: true }).success).toBe(true);
  });
  it("refuse une soumission identifiée par le champ anti-robot", () => {
    expect(
      contactSchema.safeParse({
        name: "Utilisateur Test",
        phone: "+253 77 70 13 92",
        email: "test@example.com",
        request_type: "Une question",
        message: "Demande de renseignements.",
        token: "test",
        answer: "5",
        website: "https://spam.example.com",
        consent: true,
      }).success,
    ).toBe(false);
  });
});
