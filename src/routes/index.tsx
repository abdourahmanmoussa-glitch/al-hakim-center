import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  BookOpen,
  Route as RouteIcon,
  CalendarDays,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DomainGrid, NewsGrid, FinalCta } from "@/components/content-blocks";
import hero from "@/assets/salle-formation.png.asset.json";
import business from "@/assets/management.webp.asset.json";
import { pageHead, institutional } from "@/lib/content";
import centrePhoto from "@/assets/groupe-apprenants.jpeg.asset.json";
import { CentreGallery } from "@/components/centre-gallery";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Votre centre de formation à Djibouti",
      "Apprenez aujourd’hui. Allez plus loin demain. Découvrez les formations AL-HAKIM CENTER à Balbala : langues, management, informatique et finance.",
    ),
  component: Index,
});
const benefits = [
  { icon: BookOpen, title: "Apprendre par la pratique.", detail: "Des compétences concrètes" },
  {
    icon: RouteIcon,
    title: "Un parcours à votre niveau.",
    detail: "Votre ambition, votre parcours",
  },
  { icon: CalendarDays, title: "Des formats flexibles.", detail: "Un rythme adapté à vos besoins" },
  { icon: Handshake, title: "À vos côtés à Djibouti.", detail: "Un centre de proximité à Balbala" },
];
function Index() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src={hero.url}
          alt="Apprenants et formateur réunis autour d’un ordinateur en salle de formation"
          fetchPriority="high"
        />
        <div className="site-container hero-content">
          <p className="eyebrow">Votre centre de formation à Djibouti</p>
          <h1>
            Apprenez aujourd’hui.
            <br />
            Allez plus loin
            <br />
            <span>demain.</span>
          </h1>
          <p className="hero-copy">{institutional.hero}</p>
          <div className="hero-actions">
            <Button asChild variant="pink" size="lg">
              <Link to="/formations">
                Découvrir nos formations <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="hero" size="lg">
              <Link to="/preinscription">
                Préinscription <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <p className="hero-location">
            <MapPin size={14} />
            Balbala, Djibouti · Un centre proche de vous
          </p>
        </div>
      </section>
      <section className="benefits">
        <div className="site-container benefits-inner">
          {benefits.map((item) => (
            <div className="benefit" key={item.title}>
              <div className="benefit-icon">
                <item.icon size={23} strokeWidth={1.5} />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Nos pôles de formation</p>
              <h2>Faire avancer votre avenir.</h2>
              <p className="section-description">Quatre pôles pour faire avancer vos ambitions.</p>
            </div>
            <Link to="/formations" className="text-link">
              Toutes nos formations <ArrowRight />
            </Link>
          </div>
          <DomainGrid />
        </div>
      </section>
      <section className="section section-muted">
        <div className="site-container">
          <div className="section-heading">
            <div>
              <p className="section-kicker">La vie d’AL-HAKIM CENTER</p>
              <h2>Les dernières nouvelles du centre.</h2>
            </div>
            <Link to="/blog" className="text-link">
              Toutes les actualités <ArrowRight />
            </Link>
          </div>
          <NewsGrid />
        </div>
      </section>
      <section className="section">
        <div className="site-container split-section">
          <img
            className="split-image"
            src={centrePhoto.url}
            loading="lazy"
            alt="Les apprenants réunis dans les locaux d’AL-HAKIM CENTER"
          />
          <div>
            <p className="section-kicker">Le centre</p>
            <h2>
              Un centre de proximité,
              <br />à Balbala.
            </h2>
            <p className="section-description">{institutional.introduction}</p>
            <Button className="mt-7" asChild variant="outline" size="lg">
              <Link to="/le-centre">
                Découvrir le centre <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="site-container">
          <p className="section-kicker">Votre parcours</p>
          <h2>Trois étapes vers votre formation.</h2>
          <div className="steps-grid">
            {[
              "Trouvez votre direction.",
              "Construisons votre parcours.",
              "Passez à la pratique.",
            ].map((step, i) => (
              <div key={step}>
                <div className="step-number">0{i + 1}</div>
                <h3>{step}</h3>
                {i === 0 ? (
                  <Link className="text-link mt-4" to="/formations">
                    Découvrir les formations <ArrowRight />
                  </Link>
                ) : i === 1 ? (
                  <Link className="text-link mt-4" to="/contact">
                    Parlons de votre projet <ArrowRight />
                  </Link>
                ) : (
                  <Link className="text-link mt-4" to="/preinscription">
                    Préinscription <ArrowRight />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section business-band">
        <img
          className="hero-photo"
          src={business.url}
          loading="lazy"
          alt="Une équipe travaille sur ses compétences professionnelles"
        />
        <div className="site-container">
          <p className="eyebrow">Entreprises & institutions</p>
          <h2 className="mt-6 max-w-xl">
            Faites grandir les compétences
            <br className="hidden md:block" /> de vos équipes.
          </h2>
          <p className="section-description">Des formations pensées pour vos équipes.</p>
          <Button className="mt-7" asChild variant="pink" size="lg">
            <Link to="/entreprises">
              Découvrir nos formations pour entreprises <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <CentreGallery />
      <FinalCta />
    </>
  );
}
