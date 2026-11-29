import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/content-blocks";
import { courses, domains, pageHead } from "@/lib/content";
import { posterProgrammes, projectInformation } from "@/lib/poster-programmes";
export const Route = createFileRoute("/formations/$slug")({
  loader: ({ params }) => {
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return course;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.title || "Formation indisponible",
      `Découvrez ${loaderData?.title || "les formations"} avec AL-HAKIM CENTER à Balbala, Djibouti.`,
    ),
  component: Programme,
});
function Programme() {
  const course = Route.useLoaderData();
  const domain = domains.find((d) => d.id === course.domain);
  const programme = posterProgrammes[course.slug];
  return (
    <>
      <PageIntro
        title={course.title}
        label="Programme de formation"
        description={course.description}
      />
      <div className="site-container page-content">
        <div className="split-section">
          <img className="split-image" src={domain?.image} alt={course.title} />
          <div>
            <p className="section-kicker">{domain?.title}</p>
            <h2>Votre programme de formation</h2>
            <p className="section-description">
              Niveau : {course.level} · Format : {course.format}
            </p>
            {course.upcoming && <p className="section-description">À venir</p>}
            {programme && (
              <>
                <ul className="mt-6 space-y-3 text-sm leading-7">
                  {programme.topics.map((topic) => (
                    <li
                      key={topic}
                      className="border-b border-border pb-3"
                      dir={course.slug === "informatique-base-arabe" ? "rtl" : "auto"}
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
                {programme.duration && (
                  <p className="section-description">Durée annoncée : {programme.duration}</p>
                )}
                {programme.historicalStart && (
                  <p className="section-description">
                    Session annoncée sur l’affiche : {programme.historicalStart}. Les prochaines
                    dates sont à confirmer.
                  </p>
                )}
                <a
                  href={programme.source}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link mt-5"
                >
                  Consulter l’affiche du programme <ArrowRight />
                </a>
              </>
            )}
            {course.slug === "gestion-des-projets" && (
              <div className="notice">
                <p>Informations annoncées sur l’affiche de gestion des projets :</p>
                <p>
                  {projectInformation.sessionsPerWeek} séances par semaine · Formation gratuite ·
                  Frais d’inscription :{" "}
                  {projectInformation.registrationFeeFDJ.toLocaleString("fr-FR")} FDJ.
                </p>
                <p>
                  Attestation remise à la fin de la formation. Offre et conditions actuelles à
                  confirmer auprès du centre.
                </p>
              </div>
            )}
            <div className="notice">
              Les sessions, les tarifs et les modalités seront confirmés avant toute inscription.
            </div>
            <Button asChild variant="pink" size="lg">
              <Link to="/contact">
                Demander le programme <ArrowRight />
              </Link>
            </Button>
            <div className="mt-5">
              <Link className="text-link" to="/preinscription">
                Préinscription <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
