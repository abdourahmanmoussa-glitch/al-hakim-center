import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, NewsGrid } from "@/components/content-blocks";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead(
      "Blog",
      "Retrouvez les communications et informations d’AL-HAKIM CENTER sur les formations professionnelles à Djibouti.",
    ),
  component: () => (
    <>
      <PageIntro
        title="Les dernières nouvelles du centre."
        label="Blog"
        description="Les communications d’AL-HAKIM CENTER."
      />
      <div className="site-container page-content">
        <NewsGrid all />
      </div>
    </>
  ),
});
