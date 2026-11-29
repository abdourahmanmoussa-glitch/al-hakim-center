import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "@/components/content-blocks";
import { Catalogue } from "@/components/catalogue";
import { domains, pageHead } from "@/lib/content";
export const Route = createFileRoute("/formations/")({
  validateSearch: (search: Record<string, unknown>): { domaine?: string } => ({
    domaine: domains.some((d) => d.id === search["domaine"]) ? String(search["domaine"]) : "tous",
  }),
  head: () =>
    pageHead(
      "Nos formations",
      "Les quatre pôles de formation AL-HAKIM CENTER : langues, management & affaires, informatique & technologie, comptabilité & finance.",
    ),
  component: Formations,
});
function Formations() {
  const { domaine } = Route.useSearch();
  return (
    <>
      <PageIntro
        title="Quatre pôles pour faire avancer vos ambitions."
        label="Nos formations"
        description="Langues, management & affaires, informatique & technologie, comptabilité & finance."
      />
      <Catalogue domain={domaine || "tous"} />
    </>
  );
}
