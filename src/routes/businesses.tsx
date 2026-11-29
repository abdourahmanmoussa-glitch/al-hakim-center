import { createFileRoute } from "@tanstack/react-router";
import { BusinessPage } from "@/components/business-page";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/businesses")({
  head: () =>
    pageHead(
      "Businesses",
      "Les services et parcours de formation AL-HAKIM CENTER destinés aux entreprises et aux institutions à Djibouti.",
    ),
  component: () => <BusinessPage label="Businesses" />,
});
