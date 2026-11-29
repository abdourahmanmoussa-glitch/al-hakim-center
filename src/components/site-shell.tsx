import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Mail, Globe, Menu, X, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png.asset.json";
import logoFooter from "@/assets/logo-footer.png.asset.json";
import { centre, primaryNav, secondaryNav, domains, locales } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="site-container topbar-inner">
          <span className="topbar-description">Votre centre de formation à Djibouti.</span>
          <div className="topbar-details">
            <a href={centre.phoneHref}>
              <Phone size={12} />
              {centre.phone}
            </a>
            <a className="topbar-email" href={centre.emailHref}>
              <Mail size={12} />
              {centre.email}
            </a>
            <Link className="topbar-admin" to="/administration">
              Administration <ArrowUpRight size={11} />
            </Link>
            <div className="flex items-center gap-2">
              <Globe size={12} />
              {locales.map((locale) => (
                <Button
                  key={locale.code}
                  variant="hero"
                  className="h-5 border-0 px-1 text-[10px]"
                  disabled={!locale.available}
                  title={locale.available ? "Français" : "Traduction non disponible"}
                  aria-pressed={locale.available}
                >
                  {locale.code}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <header className="main-header">
        <div className="site-container header-inner">
          <Link to="/" aria-label="AL-HAKIM CENTER — Accueil" onClick={() => setOpen(false)}>
            <img src={logo.url} className="header-logo" alt="AL-HAKIM CENTER" />
          </Link>
          <nav
            id="main-navigation"
            aria-label="Navigation principale"
            className={`main-nav ${open ? "is-open" : ""}`}
          >
            {primaryNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
              >
                {item.title}
              </Link>
            ))}
          </nav>
          <Button asChild variant="pink" className="header-cta h-10 px-4 text-xs">
            <Link to="/preinscription" onClick={() => setOpen(false)}>
              Préinscription <ArrowUpRight />
            </Link>
          </Button>
          <Button
            className="mobile-toggle"
            variant="ghost"
            size="icon"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        <nav className="secondary-nav" aria-label="Rubriques complémentaires">
          <div className="site-container secondary-inner">
            {secondaryNav.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.title}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <Link to="/">
              <img className="footer-logo" src={logoFooter.url} alt="AL-HAKIM CENTER" loading="lazy" />
            </Link>
            <p className="mt-5">
              Apprenez aujourd’hui.
              <br />
              Allez plus loin demain.
            </p>
            <p className="mt-3 inline-flex items-center gap-2">
              <MapPin size={14} />
              Balbala, Djibouti
            </p>
          </div>
          <div>
            <h3>Explorer le centre</h3>
            <div className="footer-links">
              {primaryNav.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.title}
                </Link>
              ))}
              <Link to="/preinscription">Préinscription</Link>
            </div>
          </div>
          <div>
            <h3>Nos domaines</h3>
            <div className="footer-links">
              {domains.map((d) => (
                <Link key={d.id} to="/formations" search={{ domaine: d.id }}>
                  {d.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Restons en contact</h3>
            <div className="footer-links">
              <a href={centre.phoneHref}>{centre.phone}</a>
              <a href={centre.emailHref}>{centre.email}</a>
              <a href={centre.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp <ArrowUpRight className="inline" size={12} />
              </a>
              <a href={centre.maps} target="_blank" rel="noreferrer">
                {centre.address}
                <br />
                {centre.location}
              </a>
            </div>
          </div>
        </div>
        <div className="footer-secondary">
          {secondaryNav.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.title}
            </Link>
          ))}
          <Link to="/administration">Administration</Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AL-HAKIM CENTER. Tous droits réservés.</span>
          <span>Apprendre · Se former · Réussir</span>
        </div>
      </div>
    </footer>
  );
}
