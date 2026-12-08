import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../components/site-pages";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/")({
  head: () =>
    createPageHead(
      "Home",
      "Thoughtfully raised puppies, a warm beginning, and clear guidance for finding the right companion.",
    ),
  component: HomePage,
});
