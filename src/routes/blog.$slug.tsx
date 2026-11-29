import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/content-blocks";
import { publications, pageHead } from "@/lib/content";
export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const item = publications.find((p) => p.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title || "Information indisponible",
      loaderData?.summary || "Les communications AL-HAKIM CENTER.",
    ),
  component: Article,
});
function Article() {
  const item = Route.useLoaderData();
  return (
    <>
      <PageIntro title={item.title} label="La vie du centre" description={item.summary} />
      <div className="site-container page-content">
        <img className="poster-detail" src={item.image} alt={item.title} />
        {"body" in item && (
          <p className="mx-auto mt-8 max-w-3xl text-sm leading-8 text-muted-foreground">
            {item.body}
          </p>
        )}
        <div className="notice">
          Communication fournie par le centre. Les disponibilités et les modalités actuelles sont à
          confirmer auprès d’AL-HAKIM CENTER. Pour nous joindre : +253 77 70 13 92.
        </div>
        <Button asChild variant="pink" size="lg">
          <Link to="/contact">
            En savoir plus <ArrowRight />
          </Link>
        </Button>
      </div>
    </>
  );
}
