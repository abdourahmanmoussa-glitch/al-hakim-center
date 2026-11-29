import { createFileRoute } from "@tanstack/react-router";
import { LockKeyhole, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "@/components/content-blocks";
import { centre, pageHead } from "@/lib/content";
export const Route = createFileRoute("/administration")({
  head: () => ({
    meta: [
      ...pageHead("Administration", "Accès réservé à l’administration AL-HAKIM CENTER.").meta,
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: () => (
    <>
      <PageIntro title="Administration" />
      <div className="site-container page-content">
        <LockKeyhole size={32} className="text-primary mb-5" />
        <h2>Accès réservé à l’administration.</h2>
        <div className="notice">
          L’accès à l’espace administratif doit être configuré par le centre. Aucune donnée privée
          n’est accessible sur cette page.
        </div>
        <Button asChild variant="outline">
          <a href={centre.emailHref}>
            <Mail />
            Contacter le centre
          </a>
        </Button>
      </div>
    </>
  ),
});
