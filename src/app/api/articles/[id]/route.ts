import { revalidatePath, revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import mongoose from "mongoose";
import { normalizeCategorySlug } from "@/data/categories";
import { verifyApiAuth } from "@/lib/api-auth";
import {
  estimateReadingTimeMinutes,
  parseArticleBody,
} from "@/lib/article-body";
import {
  getPublicBaseUrl,
  serializeArticle,
} from "@/lib/article-serializer";
import {
  patchArticleSchema,
  putArticleSchema,
  slugify,
} from "@/lib/article-validation";
import { connectDB } from "@/lib/mongodb";
import { ArticleModel, type ArticleDoc } from "@/models/Article";

interface RouteParams {
  params: Promise<{ id: string }>;
}

async function findArticleByIdOrExternalId(id: string): Promise<ArticleDoc | null> {
  if (mongoose.isValidObjectId(id)) {
    const byId = await ArticleModel.findById(id).lean<ArticleDoc | null>();
    if (byId) return byId;
  }
  return ArticleModel.findOne({ external_id: id }).lean<ArticleDoc | null>();
}

function invalidateBoth(
  prevSlug: string,
  prevCategory: string,
  nextSlug?: string,
  nextCategory?: string
) {
  revalidateTag("articles", { expire: 0 });
  revalidateTag(`article:${prevSlug}`, { expire: 0 });
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath(`/category/${prevCategory}`);
  revalidatePath(`/article/${prevSlug}`);
  revalidatePath(`/en/news/${prevSlug}`);
  revalidatePath(`/bn/news/${prevSlug}`);

  if (nextSlug && nextSlug !== prevSlug) {
    revalidateTag(`article:${nextSlug}`, { expire: 0 });
    revalidatePath(`/article/${nextSlug}`);
    revalidatePath(`/en/news/${nextSlug}`);
    revalidatePath(`/bn/news/${nextSlug}`);
  }
  if (nextCategory && nextCategory !== prevCategory) {
    revalidatePath(`/category/${nextCategory}`);
  }
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  try {
    await connectDB();
    const doc = await findArticleByIdOrExternalId(id);
    if (!doc) {
      return Response.json({ error: "Article not found." }, { status: 404 });
    }

    if (doc.status !== "published") {
      const auth = verifyApiAuth(req);
      if (!auth.ok) {
        return Response.json({ error: auth.error }, { status: auth.status });
      }
    }

    const baseUrl = getPublicBaseUrl(req);
    return Response.json(
      { data: serializeArticle(doc, baseUrl) },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load article.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  const auth = verifyApiAuth(req);
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = putArticleSchema.safeParse(rawBody);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const baseUrl = getPublicBaseUrl(req);

  try {
    await connectDB();
    const existing = await findArticleByIdOrExternalId(id);
    if (!existing) {
      return Response.json({ error: "Article not found." }, { status: 404 });
    }

    const nextExternalId = input.external_id ?? existing.external_id;
    if (nextExternalId !== existing.external_id) {
      const conflictExt = await ArticleModel.findOne({
        external_id: nextExternalId,
        _id: { $ne: existing._id },
      }).lean();
      if (conflictExt) {
        return Response.json(
          {
            error: "Another article already uses that external_id.",
            code: "DUPLICATE_EXTERNAL_ID",
          },
          { status: 409 }
        );
      }
    }

    const nextSlug = input.slug ?? existing.slug ?? slugify(input.translations.en.title);
    if (nextSlug !== existing.slug) {
      const conflictSlug = await ArticleModel.findOne({
        slug: nextSlug,
        _id: { $ne: existing._id },
      }).lean();
      if (conflictSlug) {
        return Response.json(
          { error: `Slug "${nextSlug}" is already in use.`, code: "DUPLICATE_SLUG" },
          { status: 409 }
        );
      }
    }

    const normalizedCategory = normalizeCategorySlug(input.category);
    const enBlocks = parseArticleBody(input.translations.en);
    const readingTime =
      input.reading_time_minutes ?? estimateReadingTimeMinutes(enBlocks);
    const publishedAt = input.published_at
      ? new Date(input.published_at)
      : existing.published_at ?? (input.status === "published" ? new Date() : undefined);

    const nextPreviousSlugs =
      nextSlug !== existing.slug
        ? Array.from(
            new Set([
              ...(existing.previous_slugs ?? []),
              existing.slug,
            ].filter((s) => s !== nextSlug))
          )
        : existing.previous_slugs ?? [];

    const updated = await ArticleModel.findByIdAndUpdate(
      existing._id,
      {
        $set: {
          external_id: nextExternalId,
          slug: nextSlug,
          previous_slugs: nextPreviousSlugs,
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
        },
        ...(input.translations.bn ? {} : { $unset: { "translations.bn": "" } }),
        ...(input.subcategory ? {} : { $unset: { subcategory: "" } }),
      },
      { new: true, runValidators: true }
    ).lean<ArticleDoc | null>();

    if (!updated) {
      return Response.json({ error: "Article not found." }, { status: 404 });
    }

    invalidateBoth(
      existing.slug,
      existing.category,
      updated.slug,
      updated.category
    );

    return Response.json(
      { data: serializeArticle(updated, baseUrl) },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update article.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: RouteParams) {
  const auth = verifyApiAuth(req);
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = patchArticleSchema.safeParse(rawBody);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const baseUrl = getPublicBaseUrl(req);

  try {
    await connectDB();
    const existing = await findArticleByIdOrExternalId(id);
    if (!existing) {
      return Response.json({ error: "Article not found." }, { status: 404 });
    }

    const nextSlug = input.slug ?? existing.slug;
    if (nextSlug !== existing.slug) {
      const conflictSlug = await ArticleModel.findOne({
        slug: nextSlug,
        _id: { $ne: existing._id },
      }).lean();
      if (conflictSlug) {
        return Response.json(
          { error: `Slug "${nextSlug}" is already in use.`, code: "DUPLICATE_SLUG" },
          { status: 409 }
        );
      }
    }

    const setFields: Record<string, unknown> = {};
    const unsetFields: Record<string, string> = {};

    if (input.slug !== undefined) {
      setFields.slug = nextSlug;
      if (nextSlug !== existing.slug) {
        setFields.previous_slugs = Array.from(
          new Set(
            [...(existing.previous_slugs ?? []), existing.slug].filter(
              (s) => s !== nextSlug
            )
          )
        );
      }
    }
    if (input.category !== undefined) {
      setFields.category = normalizeCategorySlug(input.category);
    }
    if (input.subcategory === null) {
      unsetFields.subcategory = "";
    } else if (input.subcategory !== undefined) {
      setFields.subcategory = input.subcategory.toLowerCase();
    }
    if (input.status !== undefined) {
      setFields.status = input.status;
      if (
        input.status === "published" &&
        !existing.published_at &&
        !input.published_at
      ) {
        setFields.published_at = new Date();
      }
    }
    if (input.published_at !== undefined) {
      setFields.published_at = new Date(input.published_at);
    }
    if (input.tags !== undefined) setFields.tags = input.tags;
    if (input.author_name !== undefined) setFields.author_name = input.author_name;
    if (input.author_role !== undefined) setFields.author_role = input.author_role;
    if (input.author_bio === null) {
      unsetFields.author_bio = "";
    } else if (input.author_bio !== undefined) {
      setFields.author_bio = input.author_bio;
    }
    if (input.reading_time_minutes !== undefined) {
      setFields.reading_time_minutes = input.reading_time_minutes;
    }
    if (input.cover_image !== undefined) setFields.cover_image = input.cover_image;
    if (input.cover_image_alt !== undefined) {
      setFields.cover_image_alt = input.cover_image_alt;
    }
    if (input.cover_image_caption !== undefined) {
      setFields.cover_image_caption = input.cover_image_caption;
    }
    if (input.cover_image_credit !== undefined) {
      setFields.cover_image_credit = input.cover_image_credit;
    }
    if (input.social_card_image === null) {
      unsetFields.social_card_image = "";
    } else if (input.social_card_image !== undefined) {
      setFields.social_card_image = input.social_card_image;
    }
    if (input.canonical_url === null) {
      unsetFields.canonical_url = "";
    } else if (input.canonical_url !== undefined) {
      setFields.canonical_url = input.canonical_url;
    }
    if (input.noindex !== undefined) setFields.noindex = input.noindex;
    if (input.sources !== undefined) setFields.sources = input.sources;
    if (input.division === null) {
      unsetFields.division = "";
    } else if (input.division !== undefined) {
      setFields.division = input.division;
    }
    if (input.district === null) {
      unsetFields.district = "";
    } else if (input.district !== undefined) {
      setFields.district = input.district;
    }
    if (input.is_breaking !== undefined) setFields.is_breaking = input.is_breaking;

    if (input.translations?.en) {
      setFields["translations.en"] = {
        ...existing.translations.en,
        ...input.translations.en,
      };
    }
    if (input.translations?.bn) {
      const mergedBn = {
        ...(existing.translations.bn ?? {}),
        ...input.translations.bn,
      };
      if (!mergedBn.title || !mergedBn.summary) {
        return Response.json(
          {
            error:
              "When adding translations.bn for the first time, title and summary are required.",
          },
          { status: 400 }
        );
      }
      setFields["translations.bn"] = mergedBn;
    }

    const updateQuery: Record<string, unknown> = {};
    if (Object.keys(setFields).length > 0) updateQuery.$set = setFields;
    if (Object.keys(unsetFields).length > 0) updateQuery.$unset = unsetFields;

    const updated =
      Object.keys(updateQuery).length > 0
        ? await ArticleModel.findByIdAndUpdate(existing._id, updateQuery, {
            new: true,
            runValidators: true,
          }).lean<ArticleDoc | null>()
        : existing;

    if (!updated) {
      return Response.json({ error: "Article not found." }, { status: 404 });
    }

    invalidateBoth(
      existing.slug,
      existing.category,
      updated.slug,
      updated.category
    );

    return Response.json(
      { data: serializeArticle(updated, baseUrl) },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to patch article.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const auth = verifyApiAuth(req);
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const mode = req.nextUrl.searchParams.get("mode")?.trim();

  try {
    await connectDB();
    const existing = await findArticleByIdOrExternalId(id);
    if (!existing) {
      return Response.json({ error: "Article not found." }, { status: 404 });
    }

    if (mode === "archive") {
      await ArticleModel.findByIdAndUpdate(existing._id, {
        $set: { status: "archived" },
      });
      invalidateBoth(existing.slug, existing.category);
      return Response.json(
        {
          data: {
            id: String(existing._id),
            external_id: existing.external_id,
            slug: existing.slug,
            status: "archived",
          },
        },
        { status: 200 }
      );
    }

    await ArticleModel.findByIdAndDelete(existing._id);
    invalidateBoth(existing.slug, existing.category);

    return Response.json(
      {
        data: {
          id: String(existing._id),
          external_id: existing.external_id,
          slug: existing.slug,
          deleted: true,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete article.";
    return Response.json({ error: message }, { status: 500 });
  }
}
