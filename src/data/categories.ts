export interface Category {
  slug: string;
  name: string;
  description: string;
  accentColor: string;
  inPrimaryNav?: boolean;
}

export const CATEGORIES: Category[] = [
  {
    slug: "bangladesh",
    name: "Bangladesh",
    description:
      "National politics, governance, infrastructure, urban development, and civic life across Bangladesh.",
    accentColor: "#C8102E",
    inPrimaryNav: true,
  },
  {
    slug: "opinion",
    name: "Opinion",
    description:
      "Editorials, columns, policy critiques, and reasoned commentary from leading thinkers and staff writers.",
    accentColor: "#1B365D",
    inPrimaryNav: true,
  },
  {
    slug: "business",
    name: "Business",
    description:
      "Banking, capital markets, garments & exports, trade logistics, and macroeconomic reporting.",
    accentColor: "#1B365D",
    inPrimaryNav: true,
  },
  {
    slug: "sports",
    name: "Sports",
    description:
      "International and domestic cricket, football, chess, athletics, and analysis from the pitch.",
    accentColor: "#0F766E",
    inPrimaryNav: true,
  },
  {
    slug: "entertainment",
    name: "Entertainment",
    description:
      "Cinema, theatre, music, literature, cultural festivals, and creative arts across South Asia.",
    accentColor: "#9333EA",
    inPrimaryNav: true,
  },
  {
    slug: "tech-startup",
    name: "Tech & Startup",
    description:
      "Digital infrastructure, fintech, AI innovation, and the emerging founder ecosystem.",
    accentColor: "#2563EB",
    inPrimaryNav: true,
  },
  {
    slug: "world",
    name: "World",
    description:
      "Geopolitics, South Asian diplomacy, global climate summits, trade corridors, and international affairs.",
    accentColor: "#C8102E",
    inPrimaryNav: true,
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    description:
      "Architecture, heritage, cuisine, travel, wellness, and contemporary urban living.",
    accentColor: "#B45309",
    inPrimaryNav: true,
  },
  {
    slug: "spotlight",
    name: "Spotlight",
    description:
      "In-depth investigations, longform features, and special weekend reporting by The Daily Staff.",
    accentColor: "#C8102E",
    inPrimaryNav: false,
  },
  {
    slug: "voices",
    name: "Voices",
    description:
      "First-person essays, sharp dispatches, and diverse perspectives shaping public debate.",
    accentColor: "#C8102E",
    inPrimaryNav: false,
  },
  {
    slug: "photos",
    name: "Photos",
    description:
      "Visual journalism, photo essays, and the In Focus gallery documenting everyday life.",
    accentColor: "#111827",
    inPrimaryNav: true,
  },
  {
    slug: "videos",
    name: "Videos",
    description:
      "Video dispatches, field documentaries, explainers, and newsroom briefings.",
    accentColor: "#C8102E",
    inPrimaryNav: true,
  },
  {
    slug: "news",
    name: "News",
    description:
      "Breaking developments and essential daily coverage across every desk.",
    accentColor: "#C8102E",
    inPrimaryNav: false,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
