import { z } from "zod";
import {
  getCategoryBySlug,
  getSubcategoryBySlug,
  normalizeCategorySlug,
} from "@/data/categories";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const imageUrlSchema = z
  .string()
  .trim()
  .min(1, "Image URL cannot be empty.")
  .max(1000)
  .refine(
    (val) => {
      if (val.startsWith("/api/media/") || val.startsWith("/images/")) {
        return true;
      }
      try {
        const parsed = new URL(val);
        if (parsed.protocol === "https:") return true;
        if (
          parsed.protocol === "http:" &&
          (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
        ) {
          return true;
        }
        return false;
      } catch {
        return false;
      }
    },
    {
      message:
        "Image URL must be HTTPS, http://localhost, or a local /api/media/... or /images/... path.",
    }
  );

const externalHttpUrlSchema = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (val) => {
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Source URL must start with http:// or https://." }
  );

const canonicalUrlSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => {
      if (val.startsWith("/")) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "canonical_url must be a root-relative path or http(s) URL." }
  );

export const faqItemSchema = z.object({
  question: z.string().trim().min(1).max(240),
  answer: z.string().trim().min(1).max(1200),
});

export const sourceSchema = z.object({
  publisher: z.string().trim().min(1).max(120),
  url: externalHttpUrlSchema,
});

export const translationSchema = z
  .object({
    title: z.string().trim().min(1).max(160),
    subtitle: z.string().trim().max(240).optional(),
    summary: z.string().trim().min(1).max(400),
    key_points: z.array(z.string().trim().min(1).max(200)).max(6).optional(),
    faqs: z.array(faqItemSchema).max(12).optional(),
    body_blocks: z.array(z.string().trim().min(1).max(4000)).min(1).optional(),
    body_markdown: z.string().trim().min(1).max(100000).optional(),
    body_html: z.string().trim().min(1).max(120000).optional(),
    meta_title: z.string().trim().max(70).optional(),
    meta_description: z.string().trim().max(160).optional(),
  })
  .refine(
    (data) =>
      (data.body_blocks && data.body_blocks.length > 0) ||
      Boolean(data.body_markdown?.trim()) ||
      Boolean(data.body_html?.trim()),
    {
      message:
        "Translation must provide at least one of body_blocks, body_markdown, or body_html.",
      path: ["body_markdown"],
    }
  );

export const partialTranslationSchema = z.object({
  title: z.string().trim().min(1).max(160).optional(),
  subtitle: z.string().trim().max(240).optional(),
  summary: z.string().trim().min(1).max(400).optional(),
  key_points: z.array(z.string().trim().min(1).max(200)).max(6).optional(),
  faqs: z.array(faqItemSchema).max(12).optional(),
  body_blocks: z.array(z.string().trim().min(1).max(4000)).min(1).optional(),
  body_markdown: z.string().trim().min(1).max(100000).optional(),
  body_html: z.string().trim().min(1).max(120000).optional(),
  meta_title: z.string().trim().max(70).optional(),
  meta_description: z.string().trim().max(160).optional(),
});

const categoryRefine = (
  val: { category?: string; subcategory?: string },
  ctx: z.RefinementCtx
) => {
  if (!val.category) {
    if (val.subcategory) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["subcategory"],
        message: "category must be supplied alongside subcategory.",
      });
    }
    return;
  }

  const normalized = normalizeCategorySlug(val.category);
  const cat = getCategoryBySlug(normalized);
  if (!cat) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["category"],
      message: `Unknown category slug "${val.category}". Call GET /api/categories for valid slugs.`,
    });
    return;
  }

  if (val.subcategory) {
    const sub = getSubcategoryBySlug(cat.slug, val.subcategory);
    if (!sub) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["subcategory"],
        message: `Unknown subcategory "${val.subcategory}" under category "${cat.slug}".`,
      });
    }
  }
};

const baseArticleObject = z.object({
  external_id: z.string().trim().min(1).max(160),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1)
    .max(160)
    .regex(SLUG_REGEX, "Slug must be lowercase kebab-case (a-z, 0-9, hyphens).")
    .optional(),
  category: z.string().trim().min(1).max(60),
  subcategory: z.string().trim().min(1).max(60).optional(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  translations: z.object({
    en: translationSchema,
    bn: translationSchema.optional(),
  }),
  tags: z.array(z.string().trim().min(1).max(40)).max(12).default([]),
  author_name: z.string().trim().min(1).max(80).default("Staff Reporter"),
  author_role: z.string().trim().min(1).max(80).default("Staff Correspondent"),
  author_bio: z.string().trim().max(400).optional(),
  reading_time_minutes: z.number().int().min(1).max(60).optional(),
  published_at: z
    .string()
    .datetime({ offset: true, message: "published_at must be valid ISO-8601 UTC/offset datetime." })
    .optional(),
  cover_image: imageUrlSchema,
  cover_image_alt: z.string().trim().min(1).max(200),
  cover_image_caption: z.string().trim().max(260).optional(),
  cover_image_credit: z.string().trim().max(100).default("The Daily Staff"),
  social_card_image: imageUrlSchema.optional(),
  canonical_url: canonicalUrlSchema.optional(),
  noindex: z.boolean().default(false),
  sources: z.array(sourceSchema).max(20).default([]),
  division: z.string().trim().max(60).optional(),
  district: z.string().trim().max(60).optional(),
  is_breaking: z.boolean().default(false),
});

export const createArticleSchema = baseArticleObject.superRefine(categoryRefine);

export const putArticleSchema = baseArticleObject
  .extend({
    external_id: z.string().trim().min(1).max(160).optional(),
  })
  .superRefine(categoryRefine);

export const patchArticleSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .min(1)
      .max(160)
      .regex(SLUG_REGEX, "Slug must be lowercase kebab-case (a-z, 0-9, hyphens).")
      .optional(),
    category: z.string().trim().min(1).max(60).optional(),
    subcategory: z.string().trim().min(1).max(60).nullable().optional(),
    status: z.enum(["draft", "published", "archived"]).optional(),
    translations: z
      .object({
        en: partialTranslationSchema.optional(),
        bn: partialTranslationSchema.optional(),
      })
      .optional(),
    tags: z.array(z.string().trim().min(1).max(40)).max(12).optional(),
    author_name: z.string().trim().min(1).max(80).optional(),
    author_role: z.string().trim().min(1).max(80).optional(),
    author_bio: z.string().trim().max(400).nullable().optional(),
    reading_time_minutes: z.number().int().min(1).max(60).optional(),
    published_at: z
      .string()
      .datetime({ offset: true, message: "published_at must be valid ISO-8601 UTC/offset datetime." })
      .optional(),
    cover_image: imageUrlSchema.optional(),
    cover_image_alt: z.string().trim().min(1).max(200).optional(),
    cover_image_caption: z.string().trim().max(260).optional(),
    cover_image_credit: z.string().trim().max(100).optional(),
    social_card_image: imageUrlSchema.nullable().optional(),
    canonical_url: canonicalUrlSchema.nullable().optional(),
    noindex: z.boolean().optional(),
    sources: z.array(sourceSchema).max(20).optional(),
    division: z.string().trim().max(60).nullable().optional(),
    district: z.string().trim().max(60).nullable().optional(),
    is_breaking: z.boolean().optional(),
  })
  .superRefine((val, ctx) => {
    categoryRefine(
      {
        category: val.category,
        subcategory: val.subcategory ?? undefined,
      },
      ctx
    );
  });

export function slugify(input: string): string {
  const cleaned = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 140)
    .replace(/-+$/g, "");
  return cleaned || `story-${Date.now().toString(36)}`;
}
