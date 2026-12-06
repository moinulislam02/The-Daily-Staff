import type { ArticleDoc } from "@/models/Article";

export function getPublicBaseUrl(req?: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (req) {
    try {
      const url = new URL(req.url);
      return `${url.protocol}//${url.host}`;
    } catch {
      // Fallback below
    }
  }
  return "http://localhost:3005";
}

export interface SerializedArticle {
  id: string;
  external_id: string;
  slug: string;
  status: ArticleDoc["status"];
  category: string;
  subcategory: string | null;
  translations: ArticleDoc["translations"];
  tags: string[];
  author_name: string;
  author_role: string;
  reading_time_minutes: number;
  published_at: string | null;
  cover_image: string;
  cover_image_alt: string;
  cover_image_caption: string | null;
  cover_image_credit: string;
  social_card_image: string | null;
  sources: ArticleDoc["sources"];
  division: string | null;
  district: string | null;
  is_breaking: boolean;
  urls: {
    en: string;
    bn: string;
    canonical: string;
  };
  created_at: string;
  updated_at: string;
}

export function serializeArticle(
  doc: ArticleDoc,
  baseUrl: string
): SerializedArticle {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const enUrl = `${cleanBase}/en/news/${doc.slug}`;
  const bnUrl = `${cleanBase}/bn/news/${doc.slug}`;

  return {
    id: String(doc._id),
    external_id: doc.external_id,
    slug: doc.slug,
    status: doc.status,
    category: doc.category,
    subcategory: doc.subcategory ?? null,
    translations: {
      en: doc.translations.en,
      ...(doc.translations.bn ? { bn: doc.translations.bn } : {}),
    },
    tags: doc.tags ?? [],
    author_name: doc.author_name,
    author_role: doc.author_role,
    reading_time_minutes: doc.reading_time_minutes,
    published_at: doc.published_at
      ? new Date(doc.published_at).toISOString()
      : null,
    cover_image: doc.cover_image,
    cover_image_alt: doc.cover_image_alt,
    cover_image_caption: doc.cover_image_caption ?? null,
    cover_image_credit: doc.cover_image_credit,
    social_card_image: doc.social_card_image ?? null,
    sources: (doc.sources ?? []).map((s) => ({
      publisher: s.publisher,
      url: s.url,
    })),
    division: doc.division ?? null,
    district: doc.district ?? null,
    is_breaking: Boolean(doc.is_breaking),
    urls: {
      en: enUrl,
      bn: bnUrl,
      canonical: enUrl,
    },
    created_at: new Date(doc.createdAt).toISOString(),
    updated_at: new Date(doc.updatedAt).toISOString(),
  };
}
