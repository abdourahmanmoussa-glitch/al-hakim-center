import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, DomainGrid } from "@/components/content-blocks";
import business from "@/assets/formation-en-salle.jpeg.asset.json";
export function BusinessPage({ label = "Entreprises" }: { label?: string }) {
  return (
    <>
      <PageIntro
        title="Des formations pensées pour vos équipes."
        label={label}
        description="Langues, management, outils numériques, finance : un programme construit avec vous, selon votre activité et vos objectifs."
      />
      <section className="section">
        <div className="site-container split-section">
          <img
            className="split-image"
            src={business.url}
            alt="Apprenants en formation dans les locaux du centre"
          />
          <div>
            <p className="section-kicker">Entreprises & institutions</p>
            <h2>Faites grandir les compétences de vos équipes.</h2>
            <p className="section-description">
              Un besoin spécifique ? Construisons un programme adapté à votre activité, à vos
              collaborateurs et à vos objectifs.
            </p>
            <div className="space-y-5 my-7">
              {[
                "Programmes conçus selon vos besoins",
                "Ateliers et perfectionnement professionnel",
                "Langues, management, outils numériques et finance",
              ].map((t) => (
                <p className="flex gap-3 items-center text-sm" key={t}>
                  <Check size={18} className="text-primary" />
                  {t}
                </p>
              ))}
            </div>
            <Button asChild size="lg" variant="pink">
              <Link to="/contact">
                Discutons de vos besoins <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="site-container">
          <h2 className="mb-8">Quatre pôles pour faire avancer vos ambitions.</h2>
          <DomainGrid />
        </div>
      </section>
    </>
  );
}
