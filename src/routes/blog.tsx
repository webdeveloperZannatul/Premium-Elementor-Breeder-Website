import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/components/site-pages";
import { createPageHead } from "@/lib/site-content";

export const Route = createFileRoute("/blog")({
  head: () =>
    createPageHead(
      "Blog",
      "Read practical notes on puppy care, health questions, and preparing a welcoming home for a new companion.",
    ),
  component: BlogPage,
});