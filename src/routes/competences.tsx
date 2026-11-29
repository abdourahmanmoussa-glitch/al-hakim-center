import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, DomainGrid, FinalCta } from "@/components/content-blocks";
import { pageHead } from "@/lib/content";
import { managementTopics } from "@/lib/poster-programmes";
export const Route = createFileRoute("/competences")({
  head: () =>
    pageHead(
      "Compétences",
      "Développez vos compétences en langues, management, informatique, comptabilité et finance avec AL-HAKIM CENTER.",
    ),
  component: () => (
    <>
      <PageIntro title="Compétences" description="Quatre pôles pour faire avancer vos ambitions." />
      <div className="site-container page-content">
        <DomainGrid />
        <h2 className="mt-12">Formations en management</h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {managementTopics.map((topic) => (
            <li key={topic} className="border-b border-border pb-4 text-sm">
              {topic}
            </li>
          ))}
        </ul>
      </div>
      <FinalCta />
    </>
  ),
});
