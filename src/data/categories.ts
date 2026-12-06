export interface Subcategory {
  slug: string;
  name: string;
  nameBn: string;
}

export interface Category {
  slug: string;
  name: string;
  nameBn?: string;
  aliases?: string[];
  description: string;
  accentColor: string;
  inPrimaryNav?: boolean;
  subcategories?: Subcategory[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "bangladesh",
    name: "Bangladesh",
    nameBn: "বাংলাদেশ",
    description:
      "National politics, governance, infrastructure, urban development, and civic life across Bangladesh.",
    accentColor: "#C8102E",
    inPrimaryNav: true,
    subcategories: [
      { slug: "politics-parliament", name: "Politics & Parliament", nameBn: "রাজনীতি ও সংসদ" },
      { slug: "dhaka-metro", name: "Dhaka & Urban", nameBn: "ঢাকা ও নগর" },
      { slug: "climate-agriculture", name: "Climate & Agriculture", nameBn: "জলবায়ু ও কৃষি" },
      { slug: "infrastructure", name: "Infrastructure", nameBn: "অবকাঠামো" },
    ],
  },
  {
    slug: "opinion",
    name: "Opinion",
    nameBn: "মতামত",
    description:
      "Editorials, columns, policy critiques, and reasoned commentary from leading thinkers and staff writers.",
    accentColor: "#1B365D",
    inPrimaryNav: true,
    subcategories: [
      { slug: "editorial", name: "Editorial", nameBn: "সম্পাদকীয়" },
      { slug: "columns", name: "Columns", nameBn: "কলাম" },
      { slug: "analysis", name: "Analysis", nameBn: "বিশ্লেষণ" },
    ],
  },
  {
    slug: "business",
    name: "Business",
    nameBn: "বাণিজ্য",
    description:
      "Banking, capital markets, garments & exports, trade logistics, and macroeconomic reporting.",
    accentColor: "#1B365D",
    inPrimaryNav: true,
    subcategories: [
      { slug: "markets-banking", name: "Markets & Banking", nameBn: "বাজার ও ব্যাংকিং" },
      { slug: "rmg-exports", name: "RMG & Exports", nameBn: "পোশাক ও রপ্তানি" },
      { slug: "economy-policy", name: "Economy & Policy", nameBn: "অর্থনীতি ও নীতি" },
      { slug: "corporate", name: "Corporate", nameBn: "কর্পোরেট" },
    ],
  },
  {
    slug: "sports",
    name: "Sports",
    nameBn: "খেলাধুলা",
    description:
      "International and domestic cricket, football, chess, athletics, and analysis from the pitch.",
    accentColor: "#0F766E",
    inPrimaryNav: true,
    subcategories: [
      { slug: "cricket", name: "Cricket", nameBn: "ক্রিকেট" },
      { slug: "football", name: "Football", nameBn: "ফুটবল" },
      { slug: "global-sports", name: "Global Sports", nameBn: "বিশ্ব ক্রীড়া" },
      { slug: "athletics-chess", name: "Athletics & Chess", nameBn: "অ্যাথলেটিক্স ও দাবা" },
    ],
  },
  {
    slug: "entertainment",
    name: "Entertainment",
    nameBn: "বিনোদন",
    description:
      "Cinema, theatre, music, literature, cultural festivals, and creative arts across South Asia.",
    accentColor: "#9333EA",
    inPrimaryNav: true,
    subcategories: [
      { slug: "cinema-ott", name: "Cinema & OTT", nameBn: "সিনেমা ও ওটিটি" },
      { slug: "music-arts", name: "Music & Arts", nameBn: "সংগীত ও শিল্পকলা" },
      { slug: "literature-culture", name: "Literature & Culture", nameBn: "সাহিত্য ও সংস্কৃতি" },
      { slug: "media-celebrity", name: "Media & Celebrity", nameBn: "মিডিয়া ও তারকা" },
    ],
  },
  {
    slug: "tech-startup",
    name: "Tech & Startup",
    nameBn: "প্রযুক্তি ও স্টার্টআপ",
    aliases: ["tech"],
    description:
      "Digital infrastructure, fintech, AI innovation, and the emerging founder ecosystem.",
    accentColor: "#2563EB",
    inPrimaryNav: true,
    subcategories: [
      { slug: "ai-software", name: "AI & Software", nameBn: "এআই ও সফটওয়্যার" },
      { slug: "gadgets", name: "Gadgets", nameBn: "গ্যাজেট" },
      { slug: "startups-cyber", name: "Startups & Cyber", nameBn: "স্টার্টআপ ও সাইবার" },
      { slug: "fintech-telecom", name: "Fintech & Telecom", nameBn: "ফিনটেক ও টেলিকম" },
    ],
  },
  {
    slug: "world",
    name: "World",
    nameBn: "বিশ্ব",
    description:
      "Geopolitics, South Asian diplomacy, global climate summits, trade corridors, and international affairs.",
    accentColor: "#C8102E",
    inPrimaryNav: true,
    subcategories: [
      { slug: "south-asia", name: "South Asia", nameBn: "দক্ষিণ এশিয়া" },
      { slug: "geopolitics", name: "Geopolitics", nameBn: "ভূরাজনীতি" },
      { slug: "global-economy", name: "Global Economy", nameBn: "বিশ্ব অর্থনীতি" },
      { slug: "climate-science", name: "Climate & Science", nameBn: "জলবায়ু ও বিজ্ঞান" },
    ],
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    nameBn: "জীবনযাপন",
    description:
      "Architecture, heritage, cuisine, travel, wellness, and contemporary urban living.",
    accentColor: "#B45309",
    inPrimaryNav: true,
    subcategories: [
      { slug: "food-travel", name: "Food & Travel", nameBn: "খাবার ও ভ্রমণ" },
      { slug: "heritage-design", name: "Heritage & Design", nameBn: "ঐতিহ্য ও নকশা" },
      { slug: "wellness", name: "Wellness", nameBn: "সুস্থতা" },
    ],
  },
  {
    slug: "spotlight",
    name: "Spotlight",
    nameBn: "স্পটলাইট",
    description:
      "In-depth investigations, longform features, and special weekend reporting by The Daily Staff.",
    accentColor: "#C8102E",
    inPrimaryNav: false,
  },
  {
    slug: "voices",
    name: "Voices",
    nameBn: "ভয়েসেস",
    description:
      "First-person essays, sharp dispatches, and diverse perspectives shaping public debate.",
    accentColor: "#C8102E",
    inPrimaryNav: false,
  },
  {
    slug: "photos",
    name: "Photos",
    nameBn: "ছবি",
    description:
      "Visual journalism, photo essays, and the In Focus gallery documenting everyday life.",
    accentColor: "#111827",
    inPrimaryNav: true,
  },
  {
    slug: "videos",
    name: "Videos",
    nameBn: "ভিডিও",
    description:
      "Video dispatches, field documentaries, explainers, and newsroom briefings.",
    accentColor: "#C8102E",
    inPrimaryNav: true,
  },
  {
    slug: "news",
    name: "News",
    nameBn: "সংবাদ",
    description:
      "Breaking developments and essential daily coverage across every desk.",
    accentColor: "#C8102E",
    inPrimaryNav: false,
  },
];

export function normalizeCategorySlug(slug: string): string {
  const clean = slug.trim().toLowerCase();
  const matched = CATEGORIES.find(
    (c) => c.slug === clean || (c.aliases ? c.aliases.includes(clean) : false)
  );
  return matched ? matched.slug : clean;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const clean = slug.trim().toLowerCase();
  return CATEGORIES.find(
    (c) => c.slug === clean || (c.aliases ? c.aliases.includes(clean) : false)
  );
}

export function getSubcategoryBySlug(
  categorySlug: string,
  subSlug: string
): Subcategory | undefined {
  const cat = getCategoryBySlug(categorySlug);
  if (!cat?.subcategories) return undefined;
  const cleanSub = subSlug.trim().toLowerCase();
  return cat.subcategories.find((s) => s.slug === cleanSub);
}

export function getPublishingTaxonomy() {
  return CATEGORIES.map((cat) => ({
    slug: cat.slug,
    aliases: cat.aliases ?? [],
    name: cat.name,
    name_bn: cat.nameBn ?? cat.name,
    description: cat.description,
    subcategories: (cat.subcategories ?? []).map((s) => ({
      slug: s.slug,
      name: s.name,
      name_bn: s.nameBn,
    })),
  }));
}
