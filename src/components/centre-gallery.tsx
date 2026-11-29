import { gallery } from "@/lib/content";
export function CentreGallery() {
  return (
    <section className="section section-muted">
      <div className="site-container">
        <p className="section-kicker">Au cœur d’AL-HAKIM CENTER</p>
        <h2 className="mb-8">La vie au centre.</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {gallery.map((photo) => (
            <figure key={photo.image}>
              <a
                href={photo.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Agrandir : ${photo.title}`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover rounded-md"
                />
              </a>
              <figcaption className="mt-3 text-sm text-muted-foreground">{photo.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
