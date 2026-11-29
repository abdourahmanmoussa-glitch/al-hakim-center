import { createFileRoute } from "@tanstack/react-router";
import { BusinessPage } from "@/components/business-page";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/entreprises")({
  head: () =>
    pageHead(
      "Entreprises",
      "Faites grandir les compétences de vos équipes avec les formations AL-HAKIM CENTER : langues, management, numérique et finance.",
    ),
  component: BusinessPage,
});
