import { createFileRoute } from "@tanstack/react-router";
import { PuppiesPage } from "@/components/site-pages";
import { createPageHead } from "@/lib/site-content";

export const Route = createFileRoute("/puppies")({
  head: () =>
    createPageHead(
      "Puppies",
      "Browse real puppy photos, learn about early care, and find out how to ask about current availability.",
    ),
  component: PuppiesPage,
});