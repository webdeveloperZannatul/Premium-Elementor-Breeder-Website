import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site-pages";
import { createPageHead } from "@/lib/site-content";

export const Route = createFileRoute("/contact")({
  head: () =>
    createPageHead(
      "Contact",
      "Start a friendly conversation about puppies, health questions, and finding the right fit for your home.",
    ),
  component: ContactPage,
});