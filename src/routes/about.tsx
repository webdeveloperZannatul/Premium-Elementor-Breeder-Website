import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/site-pages";
import { createPageHead } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () =>
    createPageHead(
      "About",
      "Learn about the values behind a considered puppy-breeding approach: wellbeing, kind early care, and thoughtful family matching.",
    ),
  component: AboutPage,
});