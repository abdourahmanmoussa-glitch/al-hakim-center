import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, DomainGrid } from "@/components/content-blocks";
import { centre, pageHead } from "@/lib/content";
export const Route = createFileRoute("/preinscription")({
  head: () =>
    pageHead(
      "Préinscription",
      "Manifestez votre intérêt pour une formation AL-HAKIM CENTER. Contactez le centre pour construire votre parcours à Balbala, Djibouti.",
    ),
  component: Preinscription,
});
function Preinscription() {
  return (
    <>
      <PageIntro title="Préinscription" description="Construisons votre parcours." />
      <div className="site-container page-content">
        <h2 className="mb-8">Trouvez votre direction.</h2>
        <DomainGrid />
        <div className="notice">
          Pour manifester votre intérêt pour une formation, contactez le centre. Les sessions,
          tarifs et modalités seront confirmés avant votre inscription.
        </div>
        <div className="hero-actions">
          <Button asChild variant="pink" size="lg">
            <Link to="/contact">
              Contacter le centre pour ma préinscription <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={centre.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle />
              Contacter sur WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </>
  );
}
