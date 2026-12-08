import { createFileRoute } from "@tanstack/react-router";
import { HealthTestingPage } from "@/components/site-pages";
import { createPageHead } from "@/lib/site-content";

export const Route = createFileRoute("/health-testing")({
  head: () =>
    createPageHead(
      "Health Testing",
      "Explore common health-screening questions and learn why breed-specific veterinary guidance and clear records matter.",
    ),
  component: HealthTestingPage,
});