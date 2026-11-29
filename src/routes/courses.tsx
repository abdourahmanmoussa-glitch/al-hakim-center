import { createFileRoute } from "@tanstack/react-router";
import { Catalogue } from "@/components/catalogue";
import { PageIntro } from "@/components/content-blocks";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/courses")({
  head: () =>
    pageHead(
      "Courses",
      "Découvrez les cours et parcours de formation d’AL-HAKIM CENTER à Balbala, Djibouti.",
    ),
  component: () => (
    <>
      <PageIntro title="Courses" description="Cours et parcours de formation AL-HAKIM CENTER." />
      <Catalogue />
    </>
  ),
});
