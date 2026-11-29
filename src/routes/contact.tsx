import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, ContactDetails } from "@/components/content-blocks";
import { ContactForm } from "@/components/contact-form";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Parlons de votre projet. Contactez AL-HAKIM CENTER à Balbala, Djibouti : +253 77 70 13 92, info@alhakimcenter.com.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageIntro title="Parlons de votre projet." label="Contact" />
      <div className="site-container page-content contact-grid">
        <div>
          <p className="section-kicker">Restons en contact</p>
          <h2>À votre écoute.</h2>
          <ContactDetails />
        </div>
        <div>
          <h2 className="mb-7">Votre demande</h2>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
