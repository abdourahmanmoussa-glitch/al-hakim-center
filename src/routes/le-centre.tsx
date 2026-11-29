import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, ContactDetails, DomainGrid } from "@/components/content-blocks";
import { centre, pageHead, institutional } from "@/lib/content";
import hero from "@/assets/salle-balbala.jpeg.asset.json";
import { CentreGallery } from "@/components/centre-gallery";
export const Route = createFileRoute("/le-centre")({
  head: () =>
    pageHead(
      "Le centre",
      "Un centre de proximité, à Balbala. Retrouvez AL-HAKIM CENTER, Avenue principale d’Arta, à côté de GAX Assurance, Djibouti.",
    ),
  component: Centre,
});
function Centre() {
  return (
    <>
      <PageIntro
        title="Un centre de proximité, à Balbala."
        label="Le centre"
        description="Découvrez AL-HAKIM CENTER : notre mission, nos valeurs et nos quatre pôles de formation, à Balbala, Djibouti."
      />
      <section className="section">
        <div className="site-container split-section">
          <div>
            <p className="section-kicker">AL-HAKIM CENTER</p>
            <h2>
              Le savoir est un point de départ.
              <br />
              Votre ambition fait le reste.
            </h2>
            <p className="section-description">{institutional.introduction}</p>
            <h3 className="mt-6 font-bold">Notre mission</h3>
            <p className="section-description">{institutional.mission}</p>
            <p className="section-description">
              Qualité & professionnalisme · Respect & engagement
            </p>
            <ContactDetails />
            <div className="hero-actions">
              <Button asChild>
                <a href={centre.phoneHref}>
                  <Phone />
                  Appeler le centre
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={centre.emailHref}>
                  <Mail />
                  Envoyer un e-mail
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={centre.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  Contacter sur WhatsApp
                </a>
              </Button>
            </div>
          </div>
          <img
            className="split-image"
            src={hero.url}
            alt="La salle de formation d’AL-HAKIM CENTER à Balbala"
          />
        </div>
      </section>
      <CentreGallery />
      <section className="section">
        <div className="site-container">
          <h2 className="mb-8">Quatre pôles pour faire avancer vos ambitions.</h2>
          <DomainGrid />
        </div>
      </section>
    </>
  );
}
