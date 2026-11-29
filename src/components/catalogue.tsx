import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { domains, filterCourses } from "@/lib/content";
import { useState } from "react";
import { posterProgrammes } from "@/lib/poster-programmes";

export function Catalogue({ domain = "tous" }: { domain?: string }) {
  const [expanded, setExpanded] = useState(false),
    [level, setLevel] = useState("tous");
  const filtered = filterCourses(domain).filter(
    (course) => level === "tous" || course.level === level,
  );
  const visible = expanded ? filtered : filtered.slice(0, 4);
  return (
    <div className="site-container page-content">
      <div className="filter-bar" aria-label="Filtrer par domaine">
        <Button asChild variant="filter" data-active={domain === "tous"}>
          <Link to="/formations" search={{ domaine: "tous" }}>
            Tous les domaines
          </Link>
        </Button>
        {domains.map((d) => (
          <Button asChild key={d.id} variant="filter" data-active={domain === d.id}>
            <Link to="/formations" search={{ domaine: d.id }}>
              {d.title}
            </Link>
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <p className="text-xs text-muted-foreground">
          {filtered.length} formation{filtered.length > 1 ? "s" : ""} présentée
          {filtered.length > 1 ? "s" : ""}
        </p>
        <div className="form-field">
          <label htmlFor="level">Niveau</label>
          <select id="level" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="tous">Tous les niveaux</option>
            <option>Débutant à avancé</option>
            <option>Tous niveaux</option>
          </select>
        </div>
      </div>
      <div className="course-grid">
        {visible.map((course) => {
          const d = domains.find((item) => item.id === course.domain);
          return (
            <article className="course-card" key={course.slug}>
              <img className="domain-image" src={d?.image} alt={course.title} loading="lazy" />
              <div className="course-body">
                <p className="course-meta">{d?.title}</p>
                <p className="text-xs text-muted-foreground mt-3">
                  {course.level} · {course.format}
                </p>
                {"upcoming" in course && course.upcoming && (
                  <p className="mt-2 text-xs text-primary">À venir</p>
                )}
                <h2>{course.title}</h2>
                <p className="course-description">{course.description}</p>
                <p className="text-xs text-primary mb-5">
                  {posterProgrammes[course.slug]?.topics.length || course.themes} thèmes présentés
                </p>
                <Button asChild variant="outline">
                  <Link to="/formations/$slug" params={{ slug: course.slug }}>
                    Découvrir le programme <ArrowRight />
                  </Link>
                </Button>
              </div>
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="notice">Aucune formation pour ces filtres.</p>}
      <div className="notice">
        Programmes proposés dans le projet du centre. Les sessions, les tarifs et les modalités
        seront confirmés avant toute inscription.
      </div>
      {!expanded && filtered.length > 4 && (
        <Button variant="pink" size="lg" onClick={() => setExpanded(true)}>
          Voir plus de formations <ArrowRight />
        </Button>
      )}
    </div>
  );
}
