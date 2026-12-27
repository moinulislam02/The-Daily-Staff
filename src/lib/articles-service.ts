import { cacheLife, cacheTag } from "next/cache";
import { ARTICLES, type Article } from "@/data/articles";
import {
  getSubcategoryBySlug,
  normalizeCategorySlug,
} from "@/data/categories";
import { tryConnectDB } from "@/lib/mongodb";
import {
  ArticleModel,
  type ArticleDoc,
  type ArticleFaqDoc,
  type ArticleSourceDoc,
} from "@/models/Article";
import {
  blocksToPlainParagraphs,
  parseArticleBody,
  type BodyBlock,
} from "@/lib/article-body";
import { slugifyAuthor } from "@/lib/seo";

export interface UnifiedArticle extends Article {
  subcategory?: string;
  subcategoryName?: string;
  subtitle?: string;
  keyPoints?: string[];
  faqs?: ArticleFaqDoc[];
  bodyBlocks?: BodyBlock[];
  sources?: ArticleSourceDoc[];
  metaTitle?: string;
  metaDescription?: string;
  socialCardImage?: string;
  coverImageAlt?: string;
  canonicalUrl?: string;
  noindex?: boolean;
  updatedAt?: string;
  authorBio?: string;
  hasBangla?: boolean;
  fromDb?: boolean;
}

function formatRelativeTime(dateInput?: Date | string): string {
  if (!dateInput) return "Just filed";
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "Just filed";
  const diffMs = Date.now() - d.getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(d);
}

function mapSeedArticle(article: Article): UnifiedArticle {
  return {
    ...article,
    coverImageAlt: article.title,
    hasBangla: false,
    fromDb: false,
  };
}

function mapDocToUnifiedArticle(
  doc: ArticleDoc,
  lang: "en" | "bn" = "en"
): UnifiedArticle {
  const hasBangla = Boolean(doc.translations?.bn?.title);
  const active =
    lang === "bn" && doc.translations?.bn?.title
      ? doc.translations.bn
      : doc.translations.en;

  const blocks = parseArticleBody({
    body_blocks: active.body_blocks,
    body_markdown: active.body_markdown,
    body_html: active.body_html,
  });

  const plainParagraphs = blocksToPlainParagraphs(blocks);
  const sub = doc.subcategory
    ? getSubcategoryBySlug(doc.category, doc.subcategory)
    : undefined;
  const publishedIso = doc.published_at
    ? new Date(doc.published_at).toISOString()
    : new Date(doc.createdAt).toISOString();
  const updatedIso = doc.updatedAt
    ? new Date(doc.updatedAt).toISOString()
    : publishedIso;

  const quoteBlock = blocks.find((b) => b.type === "blockquote");

  return {
    slug: doc.slug,
    title: active.title,
    subtitle: active.subtitle,
    kicker:
      (lang === "bn" ? sub?.nameBn : sub?.name) ??
      doc.category.toUpperCase(),
    excerpt: active.summary,
    content: plainParagraphs.length > 0 ? plainParagraphs : [active.summary],
    bodyBlocks: blocks,
    keyPoints: active.key_points ?? [],
    faqs: (active.faqs ?? []).map((f) => ({
      question: f.question,
      answer: f.answer,
    })),
    sources: (doc.sources ?? []).map((s) => ({
      publisher: s.publisher,
      url: s.url,
    })),
    pullQuote: quoteBlock?.text,
    category: normalizeCategorySlug(doc.category),
    subcategory: doc.subcategory,
    subcategoryName: lang === "bn" ? sub?.nameBn : sub?.name,
    author: {
      name: doc.author_name,
      role: doc.author_role || "Staff Correspondent",
    },
    authorBio: doc.author_bio,
    publishedAt: publishedIso,
    updatedAt: updatedIso,
    relativeTime: formatRelativeTime(publishedIso),
    readTime: `${doc.reading_time_minutes || 4} min read`,
    image: doc.cover_image,
    imageCaption: doc.cover_image_caption || doc.cover_image_alt,
    imageCredit: doc.cover_image_credit || "The Daily Staff",
    coverImageAlt: doc.cover_image_alt,
    socialCardImage: doc.social_card_image,
    canonicalUrl: doc.canonical_url,
    noindex: Boolean(doc.noindex),
    metaTitle: active.meta_title,
    metaDescription: active.meta_description,
    tags: doc.tags ?? [],
    division: doc.division,
    district: doc.district,
    views: doc.views ?? 0,
    isBreaking: Boolean(doc.is_breaking),
    hasBangla,
    fromDb: true,
  };
}

export async function getLiveAllArticles(): Promise<UnifiedArticle[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");

  const seedArticles = ARTICLES.map(mapSeedArticle);
  const conn = await tryConnectDB();
  if (!conn) return seedArticles;

  try {
    const docs = await ArticleModel.find({ status: "published" })
      .sort({ published_at: -1, createdAt: -1 })
      .limit(120)
      .lean<ArticleDoc[]>();

    const dbArticles = docs.map((doc) => mapDocToUnifiedArticle(doc, "en"));
    const dbSlugs = new Set(dbArticles.map((a) => a.slug));
    const merged = [
      ...dbArticles,
      ...seedArticles.filter((s) => !dbSlugs.has(s.slug)),
    ];
    return merged;
  } catch {
    return seedArticles;
  }
}

export async function getLiveArticleBySlug(
  slug: string,
  lang: "en" | "bn" = "en"
): Promise<UnifiedArticle | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");
  cacheTag(`article:${slug}`);

  const conn = await tryConnectDB();
  if (conn) {
    try {
      const doc = await ArticleModel.findOne({
        slug: slug.toLowerCase(),
        status: "published",
      }).lean<ArticleDoc | null>();

      if (doc) {
        return mapDocToUnifiedArticle(doc, lang);
      }
    } catch {
      // Fallback to seed articles below
    }
  }

  const seed = ARTICLES.find((a) => a.slug === slug);
  return seed ? mapSeedArticle(seed) : null;
}

export async function getLiveRedirectSlug(
  oldSlug: string
): Promise<string | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");

  const conn = await tryConnectDB();
  if (!conn) return null;

  try {
    const doc = await ArticleModel.findOne({
      previous_slugs: oldSlug.toLowerCase(),
      status: "published",
    })
      .select({ slug: 1 })
      .lean<{ slug: string } | null>();
    return doc?.slug ?? null;
  } catch {
    return null;
  }
}

export async function getLiveArticlesByAuthorSlug(authorSlug: string): Promise<{
  authorName: string;
  authorRole: string;
  authorBio?: string;
  articles: UnifiedArticle[];
} | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");

  const normalized = authorSlug.trim().toLowerCase();
  const all = await getLiveAllArticles();
  const matched = all.filter(
    (a) => slugifyAuthor(a.author.name) === normalized
  );
  if (matched.length === 0) return null;

  const primary = matched[0];
  const bioArticle = matched.find((a) => a.authorBio);
  return {
    authorName: primary.author.name,
    authorRole: primary.author.role,
    authorBio: bioArticle?.authorBio,
    articles: matched,
  };
}

export async function getLiveArticlesByCategory(
  categorySlug: string,
  subcategorySlug?: string
): Promise<UnifiedArticle[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("articles");

  const normalizedCat = normalizeCategorySlug(categorySlug);
  const all = await getLiveAllArticles();

  let list: UnifiedArticle[];
  if (normalizedCat === "news") {
    list = [...all];
  } else if (normalizedCat === "videos") {
    list = all.filter((a) => a.category === "videos" || a.isVideo);
  } else if (normalizedCat === "photos") {
    list = all.filter(
      (a) => a.category === "spotlight" || a.tags.includes("Photo Essay")
    );
  } else {
    list = all.filter((a) => a.category === normalizedCat);
  }

  if (subcategorySlug) {
    const subLower = subcategorySlug.trim().toLowerCase();
    list = list.filter((a) => a.subcategory === subLower);
  }

  list.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return list;
}
