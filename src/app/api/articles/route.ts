import { revalidatePath, revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { normalizeCategorySlug } from "@/data/categories";
import { hasValidApiAuth, verifyApiAuth } from "@/lib/api-auth";
import {
  estimateReadingTimeMinutes,
  parseArticleBody,
} from "@/lib/article-body";
import {
  getPublicBaseUrl,
  serializeArticle,
} from "@/lib/article-serializer";
import { createArticleSchema, slugify } from "@/lib/article-validation";
import { connectDB } from "@/lib/mongodb";
import { ArticleModel, type ArticleDoc } from "@/models/Article";

function invalidateArticleCaches(slug: string, category: string) {
  revalidateTag("articles", { expire: 0 });
  revalidateTag(`article:${slug}`, { expire: 0 });
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath(`/category/${category}`);
  revalidatePath(`/article/${slug}`);
  revalidatePath(`/en/news/${slug}`);
  revalidatePath(`/bn/news/${slug}`);
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const baseUrl = getPublicBaseUrl(req);
    const { searchParams } = req.nextUrl;

    const externalId = searchParams.get("external_id")?.trim();
    if (externalId) {
      const auth = verifyApiAuth(req);
      if (!auth.ok) {
        return Response.json({ error: auth.error }, { status: auth.status });
      }

      const existing = await ArticleModel.findOne({
        external_id: externalId,
      }).lean<ArticleDoc | null>();

      if (!existing) {
        return Response.json({ exists: false, data: null }, { status: 200 });
      }

      return Response.json(
        { exists: true, data: serializeArticle(existing, baseUrl) },
        { status: 200 }
      );
    }

    const requestedStatus = searchParams.get("status")?.trim();
    const isAuthenticated = hasValidApiAuth(req);

    if (
      requestedStatus &&
      requestedStatus !== "published" &&
      !isAuthenticated
    ) {
      return Response.json(
        { error: "Authentication required to query non-published articles." },
        { status: 401 }
      );
    }

    const filter: Record<string, unknown> = {};
    if (requestedStatus) {
      filter.status = requestedStatus;
    } else if (!isAuthenticated) {
      filter.status = "published";
    }

    const categoryParam = searchParams.get("category")?.trim();
    if (categoryParam) {
      filter.category = normalizeCategorySlug(categoryParam);
    }

    const subcategoryParam = searchParams.get("subcategory")?.trim();
    if (subcategoryParam) {
      filter.subcategory = subcategoryParam.toLowerCase();
    }

    const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(searchParams.get("limit") ?? "20", 10) || 20)
    );
    const skip = (page - 1) * limit;

    const [docs, total] = await Promise.all([
      ArticleModel.find(filter)
        .sort({ published_at: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean<ArticleDoc[]>(),
      ArticleModel.countDocuments(filter),
    ]);

    return Response.json(
      {
        data: docs.map((doc) => serializeArticle(doc, baseUrl)),
        pagination: {
          page,
          limit,
          total,
          total_pages: Math.max(1, Math.ceil(total / limit)),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to query articles.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = verifyApiAuth(req);
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = createArticleSchema.safeParse(rawBody);
  if (!parsed.success) {
    return Response.json(
      {
        error: "Validation failed.",
        details: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const baseUrl = getPublicBaseUrl(req);

  try {
    await connectDB();

    // Duplicate safety check on external_id
    const existingByExternalId = await ArticleModel.findOne({
      external_id: input.external_id,
    }).lean<ArticleDoc | null>();

    if (existingByExternalId) {
      return Response.json(
        {
          error: "Article with this external_id already exists.",
          code: "DUPLICATE_EXTERNAL_ID",
          data: serializeArticle(existingByExternalId, baseUrl),
        },
        { status: 409 }
      );
    }

    const normalizedCategory = normalizeCategorySlug(input.category);
    let finalSlug = input.slug ? input.slug : slugify(input.translations.en.title);

    const existingSlug = await ArticleModel.findOne({
      slug: finalSlug,
    }).lean<ArticleDoc | null>();

    if (existingSlug) {
      if (input.slug) {
        return Response.json(
          {
            error: `Slug "${finalSlug}" is already in use.`,
            code: "DUPLICATE_SLUG",
          },
          { status: 409 }
        );
      }
      const suffix = Math.random().toString(36).slice(2, 6);
      finalSlug = `${finalSlug}-${suffix}`;
    }

    const enBlocks = parseArticleBody(input.translations.en);
    const readingTime =
      input.reading_time_minutes ?? estimateReadingTimeMinutes(enBlocks);

    const publishedAt = input.published_at
      ? new Date(input.published_at)
      : input.status === "published"
      ? new Date()
      : undefined;

    const created = await ArticleModel.create({
      external_id: input.external_id,
      slug: finalSlug,
      category: normalizedCategory,
      subcategory: input.subcategory?.toLowerCase(),
      status: input.status,
      translations: {
        en: input.translations.en,
        ...(input.translations.bn ? { bn: input.translations.bn } : {}),
      },
      tags: input.tags,
      author_name: input.author_name,
      author_role: input.author_role,
      author_bio: input.author_bio,
      reading_time_minutes: readingTime,
      published_at: publishedAt,
      cover_image: input.cover_image,
      cover_image_alt: input.cover_image_alt,
      cover_image_caption: input.cover_image_caption,
      cover_image_credit: input.cover_image_credit,
      social_card_image: input.social_card_image,
      canonical_url: input.canonical_url,
      noindex: input.noindex,
      sources: input.sources,
      division: input.division,
      district: input.district,
      is_breaking: input.is_breaking,
    });

    const createdObj = created.toObject() as ArticleDoc;
    invalidateArticleCaches(createdObj.slug, createdObj.category);

    return Response.json(
      { data: serializeArticle(createdObj, baseUrl) },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create article.";
    return Response.json({ error: message }, { status: 500 });
  }
}
