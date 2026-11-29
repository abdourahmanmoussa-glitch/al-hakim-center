import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { centre, domains, publications } from "@/lib/content";

export function PageIntro({
  title,
  description,
  label,
}: {
  title: string;
  description?: string;
  label?: string;
}) {
  return (
    <section className="page-intro">
      <div className="site-container">
        <div className="breadcrumb">
          <Link to="/">Accueil</Link>
          <span className="mx-2">/</span>
          {label || title}
        </div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  );
}
export function DomainGrid() {
  return (
    <div className="domain-grid">
      {domains.map((domain) => (
        <Link
          to="/formations"
          search={{ domaine: domain.id }}
          className="domain-card"
          key={domain.id}
        >
          <img src={domain.image} alt={domain.title} className="domain-image" loading="lazy" />
          <div className="domain-body">
            <h3>{domain.title}</h3>
            <p>{domain.message}</p>
            <span className="text-link">
              Explorer les formations <ArrowUpRight />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function NewsGrid({ all = false }: { all?: boolean }) {
  return (
    <div className="news-grid">
      {(all ? publications : publications.slice(0, 3)).map((item) => (
        <article className="news-card" key={item.slug}>
          <Link to="/blog/$slug" params={{ slug: item.slug }}>
            <img className="news-card-image" src={item.image} alt={item.title} loading="lazy" />
          </Link>
          <div className="news-body">
            <span className="section-kicker">La vie du centre</span>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <Link className="text-link" to="/blog/$slug" params={{ slug: item.slug }}>
              Lire l’information <ArrowRight />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
export function ContactDetails() {
  return (
    <div>
      <div className="contact-item">
        <Phone />
        <div>
          <h3>Téléphone</h3>
          <a href={centre.phoneHref}>{centre.phone}</a>
        </div>
      </div>
      <div className="contact-item">
        <Mail />
        <div>
          <h3>E-mail</h3>
          <a href={centre.emailHref}>{centre.email}</a>
        </div>
      </div>
      <div className="contact-item">
        <MessageCircle />
        <div>
          <h3>WhatsApp</h3>
          <a href={centre.whatsapp} target="_blank" rel="noreferrer">
            {centre.phone} <ArrowUpRight className="inline" size={12} />
          </a>
        </div>
      </div>
      <div className="contact-item">
        <MapPin />
        <div>
          <h3>Venez nous rencontrer</h3>
          <p>
            {centre.address}
            <br />
            {centre.location}
          </p>
          <a href={centre.maps} target="_blank" rel="noreferrer" className="text-link mt-3">
            Ouvrir la localisation <ArrowUpRight className="inline" size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
export function FinalCta() {
  return (
    <section className="section section-muted final-cta">
      <div className="site-container">
        <p className="section-kicker">AL-HAKIM CENTER</p>
        <h2>Votre avenir commence ici.</h2>
        <div className="hero-actions">
          <Button variant="pink" asChild size="lg">
            <Link to="/formations">
              Découvrir les formations <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" asChild size="lg">
            <Link to="/contact">
              Nous contacter <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
