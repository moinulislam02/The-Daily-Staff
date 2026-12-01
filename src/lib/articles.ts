import { ARTICLES, Article } from "@/data/articles";

export function getAllArticles(): Article[] {
  return ARTICLES;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByRole(role: string, limit?: number): Article[] {
  const list = ARTICLES.filter((a) => a.sectionRole === role);
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getArticlesByCategory(categorySlug: string, limit?: number): Article[] {
  let list: Article[];
  if (categorySlug === "news") {
    list = [...ARTICLES];
  } else if (categorySlug === "videos") {
    list = ARTICLES.filter((a) => a.category === "videos" || a.isVideo);
  } else if (categorySlug === "photos") {
    list = ARTICLES.filter((a) => a.category === "spotlight" || a.tags.includes("Photo Essay"));
  } else {
    list = ARTICLES.filter((a) => a.category === categorySlug);
  }

  list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return typeof limit === "number" ? list.slice(0, limit) : list;
}

export function getMostReadArticles(limit = 5): Article[] {
  return [...ARTICLES].sort((a, b) => b.views - a.views).slice(0, limit);
}

export function getLatestArticles(limit = 5): Article[] {
  return [...ARTICLES]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

export function getBreakingArticles(): Article[] {
  return ARTICLES.filter((a) => a.isBreaking);
}

export function getRegionalArticles(division?: string, district?: string): Article[] {
  return ARTICLES.filter((a) => {
    if (!a.division) return false;
    if (division && a.division.toLowerCase() !== division.toLowerCase()) return false;
    if (district && a.district?.toLowerCase() !== district.toLowerCase()) return false;
    return true;
  });
}

export function searchArticles(query: string, category?: string): Article[] {
  const q = query.trim().toLowerCase();
  return ARTICLES.filter((a) => {
    if (category && category !== "all" && a.category !== category) return false;
    if (!q) return true;
    const haystack = [
      a.title,
      a.excerpt,
      a.kicker ?? "",
      a.author.name,
      a.category,
      a.division ?? "",
      a.district ?? "",
      ...a.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const sameCategory = ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const rest = ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category !== article.category
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

const RED_PENCIL_NOTES = [
  "Desk note: Figures cross-checked against Ministry & BBS district bulletins.",
  "Desk note: Direct field reporting filed from bureau correspondents.",
  "Desk note: Updated for the Dhaka Morning Final edition.",
  "Desk note: Verified with independent hydrological and trade records.",
];

export function getArticlePrintMeta(slug: string): {
  pageNumber: number;
  columnInches: number;
  redPencilNote: string;
} {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const pageNumber = (hash % 11) + 2; // Pages 2..12
  const columnInches = 14 + (hash % 24);
  const redPencilNote = RED_PENCIL_NOTES[hash % RED_PENCIL_NOTES.length];
  return { pageNumber, columnInches, redPencilNote };
}

