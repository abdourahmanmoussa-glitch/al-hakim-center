import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/content-blocks";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/skill-assessment")({
  head: () =>
    pageHead(
      "Skill Assessment",
      "Évaluation des compétences et du niveau des apprenants AL-HAKIM CENTER. Contactez le centre pour construire votre parcours.",
    ),
  component: () => (
    <>
      <PageIntro title="Skill Assessment" description="Un parcours à votre niveau." />
      <div className="site-container page-content">
        <h2>Évaluation des compétences et du niveau</h2>
        <div className="notice">
          Contactez le centre pour connaître les modalités d’évaluation disponibles.
        </div>
        <Button asChild variant="pink" size="lg">
          <Link to="/contact">
            Construisons votre parcours <ArrowRight />
          </Link>
        </Button>
      </div>
    </>
  ),
});
