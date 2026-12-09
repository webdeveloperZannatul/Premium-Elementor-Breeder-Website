import litterTogether from "@/assets/litter-together.jpg.asset.json";
import firstWeeks from "@/assets/first-weeks.jpg.asset.json";
import litterPile from "@/assets/litter-pile.jpg.asset.json";
import redCollarPuppy from "@/assets/red-collar-puppy.jpg.asset.json";
import familyDogs from "@/assets/family-dogs-sunshine.jpg.asset.json";
import puppyRoom from "@/assets/puppy-room.jpg.asset.json";

export const SITE_NAME = "Willow Creek Doodles";

export const navigationItems = [
  { label: "Home", to: "/" },
  { label: "Puppies", to: "/puppies" },
  { label: "About", to: "/about" },
  { label: "Health Testing", to: "/health-testing" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const puppyPhotos = [
  {
    src: litterTogether.url,
    alt: "Two young curly-coated puppies resting side by side on a patterned blanket.",
    caption: "A sleepy pair",
    detail: "The first weeks",
  },
  {
    src: firstWeeks.url,
    alt: "Two young puppies looking toward the camera from a soft cream mat.",
    caption: "Getting curious",
    detail: "A little more sure",
  },
  {
    src: litterPile.url,
    alt: "A small puppy peeking out from a cuddle of littermates.",
    caption: "Close together",
    detail: "Litter time",
  },
  {
    src: redCollarPuppy.url,
    alt: "A puppy in a red collar standing among its littermates.",
    caption: "A bright hello",
    detail: "Finding their feet",
  },
] as const;

export const familyPhotos = {
  familyDogs: {
    src: familyDogs.url,
    alt: "A curly-coated adult dog relaxing outdoors in the sunshine.",
  },
  puppyRoom: {
    src: puppyRoom.url,
    alt: "A tidy puppy room with a fenced play area and soft bedding.",
  },
};

export const journalEntries = [
  {
    title: "The first days at home",
    category: "Puppy care",
    summary:
      "A gentle arrival starts with a quiet corner, a little patience, and room for your new companion to settle in at their own pace.",
    image: firstWeeks.url,
    alt: "Two puppies resting together during their early weeks.",
  },
  {
    title: "Questions worth asking about health",
    category: "Health & wellbeing",
    summary:
      "A good conversation covers the parents, the tests recommended for the breed, and how veterinary guidance shapes each decision.",
    image: familyDogs.url,
    alt: "An adult curly-coated dog enjoying a sunny afternoon outdoors.",
  },
  {
    title: "Preparing a welcoming space",
    category: "At home",
    summary:
      "Simple, considered preparations can help make the first few days feel calmer for both your household and your puppy.",
    image: puppyRoom.url,
    alt: "A clean, prepared puppy room with a safe play area.",
  },
] as const;

export function createPageHead(title: string, description: string) {
  const pageTitle = `${title} | ${SITE_NAME}`;

  return {
    meta: [
      { title: pageTitle },
      { name: "description", content: description },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
