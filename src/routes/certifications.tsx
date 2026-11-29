import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/content-blocks";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/certifications")({
  head: () =>
    pageHead(
      "Certifications",
      "Informations sur les certifications des formations AL-HAKIM CENTER. Les certifications disponibles sont à confirmer auprès du centre.",
    ),
  component: () => (
    <>
      <PageIntro title="Certifications" />
      <div className="site-container page-content">
        <h2>Les certifications du centre</h2>
        <p className="section-description">
          Chaque participant recevra un certificat à la fin du programme de formation.
        </p>
        <p className="section-description">
          Les affiches du centre mentionnent un certificat de formation et une attestation de
          formation. Pour la gestion des projets, l’attestation est remise à la fin de la formation.
        </p>
        <div className="notice">
          Les conditions de délivrance sont à confirmer auprès du centre. Aucune accréditation
          externe n’est annoncée ici.
        </div>
        <Button asChild variant="pink" size="lg">
          <Link to="/contact">
            Se renseigner auprès du centre <ArrowRight />
          </Link>
        </Button>
      </div>
    </>
  ),
});
