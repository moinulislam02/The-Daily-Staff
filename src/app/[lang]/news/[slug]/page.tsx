import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getAllArticles, getArticlePrintMeta } from "@/lib/articles";
import {
  getLiveAllArticles,
  getLiveArticleBySlug,
  getLiveArticlesByCategory,
  getLiveRedirectSlug,
} from "@/lib/articles-service";
import { getCategoryBySlug } from "@/data/categories";
import { ArticleReader } from "@/components/ArticleReader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildArticleJsonLd, SITE_NAME } from "@/lib/seo";

type SupportedLang = "en" | "bn";

function isSupportedLang(val: string): val is SupportedLang {
  return val === "en" || val === "bn";
}

export async function generateStaticParams() {
  const sampleSlugs = getAllArticles()
    .slice(0, 4)
    .map((a) => a.slug);
  const params: Array<{ lang: string; slug: string }> = [];
  for (const slug of sampleSlugs) {
    params.push({ lang: "en", slug });
    params.push({ lang: "bn", slug });
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isSupportedLang(lang)) {
    return { title: "Story Not Found", robots: { index: false, follow: true } };
  }

  const article = await getLiveArticleBySlug(slug, lang);
  if (!article) {
    return { title: "Story Not Found", robots: { index: false, follow: true } };
  }

  const ogImages = [
    {
      url: article.image,
      alt: article.coverImageAlt || article.title,
    },
  ];
  if (article.socialCardImage) {
    ogImages.push({
      url: article.socialCardImage,
      alt: article.coverImageAlt || article.title,
    });
  }

  const selfPath =
    lang === "bn" && article.hasBangla
      ? `/bn/news/${article.slug}`
      : `/en/news/${article.slug}`;
  const canonical = article.canonicalUrl || selfPath;
  const seoTitle = article.metaTitle || article.title;
  const seoDescription = article.metaDescription || article.excerpt;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical,
      languages: {
        en: `/en/news/${article.slug}`,
        ...(article.hasBangla ? { bn: `/bn/news/${article.slug}` } : {}),
      },
    },
    ...(article.noindex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: "article",
      siteName: SITE_NAME,
      url: canonical,
      locale: lang === "bn" ? "bn_BD" : "en_US",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: [article.author.name],
      section: article.category,
      tags: article.tags,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [article.socialCardImage || article.image],
    },
  };
}

function ArticleLoadingFallback() {
  return (
    <div className="py-10 mx-auto max-w-[1180px] animate-pulse space-y-4">
      <div className="h-4 w-40 bg-[var(--ink-wash)]" />
      <div className="h-12 w-3/4 bg-[var(--ink-wash)]" />
      <div className="h-6 w-2/3 bg-[var(--ink-wash)]" />
      <div className="h-80 w-full max-w-[820px] bg-[var(--ink-wash)]" />
    </div>
  );
}

async function NewsArticleContent({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isSupportedLang(lang)) notFound();

  const article = await getLiveArticleBySlug(slug, lang);
  if (!article) {
    const redirectedSlug = await getLiveRedirectSlug(slug);
    if (redirectedSlug) {
      permanentRedirect(`/${lang}/news/${redirectedSlug}`);
    }
    notFound();
  }

  const category = getCategoryBySlug(article.category);
  const printMeta = getArticlePrintMeta(article.slug);

  const [sectionAll, allLive] = await Promise.all([
    getLiveArticlesByCategory(article.category),
    getLiveAllArticles(),
  ]);

  const sameSection = sectionAll
    .filter((a) => a.slug !== article.slug)
    .slice(0, 4);
  const alsoInEdition = allLive
    .filter((a) => a.slug !== article.slug && a.category !== article.category)
    .slice(0, 4);

  const dateFormatter = new Intl.DateTimeFormat(
    lang === "bn" ? "bn-BD" : "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "Asia/Dhaka",
    }
  );

  const formattedDate = dateFormatter.format(new Date(article.publishedAt));
  const publishedMs = new Date(article.publishedAt).getTime();
  const updatedMs = article.updatedAt
    ? new Date(article.updatedAt).getTime()
    : publishedMs;
  const hasMeaningfulUpdate =
    !Number.isNaN(updatedMs) &&
    !Number.isNaN(publishedMs) &&
    updatedMs - publishedMs > 60_000;
  const formattedUpdatedDate = hasMeaningfulUpdate
    ? dateFormatter.format(new Date(updatedMs))
    : undefined;

  const categoryLabel =
    lang === "bn" ? category?.nameBn ?? category?.name : category?.name;

  const canonicalPath =
    article.canonicalUrl ||
    (lang === "bn" && article.hasBangla
      ? `/bn/news/${article.slug}`
      : `/en/news/${article.slug}`);

  const schemaImages = [article.image];
  if (article.socialCardImage) schemaImages.push(article.socialCardImage);

  const breadcrumbItems = [
    { name: lang === "bn" ? "প্রথম পাতা" : "Front Page", href: "/" },
    {
      name: categoryLabel ?? article.category,
      href: `/category/${article.category}`,
    },
    ...(article.subcategory
      ? [
          {
            name: article.subcategoryName ?? article.subcategory,
            href: `/category/${article.category}?sub=${encodeURIComponent(article.subcategory)}`,
          },
        ]
      : []),
    { name: article.title },
  ];

  return (
    <div className="py-6">
      <JsonLd
        data={buildArticleJsonLd({
          headline: article.title,
          description: article.metaDescription || article.excerpt,
          url: canonicalPath,
          images: schemaImages,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt || article.publishedAt,
          authorName: article.author.name,
          authorRole: article.author.role,
          section: categoryLabel ?? article.category,
          keywords: article.tags,
          lang,
        })}
      />

      <article className="mx-auto max-w-[1180px]">
        <div className="border-b border-[var(--rule)] pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Breadcrumbs items={breadcrumbItems} />
              <span className="font-mono-meta text-[12px] text-[var(--ink-muted)]">
                · p. {printMeta.pageNumber}
              </span>
              {article.division && (
                <span className="font-mono-meta text-[12px] text-[var(--ink-muted)]">
                  ·{" "}
                  <Link
                    href={`/regional?division=${encodeURIComponent(article.division)}`}
                    className="text-[var(--cobalt)] hover:underline"
                  >
                    {article.district
                      ? `${article.district}, ${article.division}`
                      : article.division}
                  </Link>
                </span>
              )}
            </div>

            {/* Bilingual Switcher */}
            <div
              role="group"
              aria-label="Edition language"
              className="inline-flex items-center border border-[var(--ink)] font-mono-meta text-[12px]"
            >
              <Link
                href={`/en/news/${article.slug}`}
                hrefLang="en"
                className={`px-2.5 py-1 transition-colors ${
                  lang === "en"
                    ? "bg-[var(--ink)] text-[var(--paper)] font-semibold"
                    : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink-wash)]"
                }`}
              >
                EN
              </Link>
              <Link
                href={`/bn/news/${article.slug}`}
                hrefLang="bn"
                title={
                  article.hasBangla
                    ? "Read in Bangla"
                    : "Bangla edition (falls back to English if untranslated)"
                }
                className={`border-l border-[var(--ink)] px-2.5 py-1 transition-colors ${
                  lang === "bn"
                    ? "bg-[var(--ink)] text-[var(--paper)] font-semibold"
                    : "bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink-wash)]"
                }`}
              >
                বাংলা
              </Link>
            </div>
          </div>

          <p className="mt-3 font-mono-meta text-[12.5px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
            {article.kicker || categoryLabel || article.category}
          </p>
          <h1
            className={`mt-1.5 max-w-4xl text-3xl sm:text-5xl font-bold leading-[1.08] tracking-[-0.02em] text-[var(--ink)] ${
              lang === "bn" ? "font-bengali" : "font-editorial"
            }`}
          >
            {article.title}
          </h1>
          {article.subtitle && (
            <p
              className={`mt-2 max-w-3xl text-xl sm:text-2xl font-medium leading-snug text-[var(--ink)] ${
                lang === "bn" ? "font-bengali" : "font-editorial"
              }`}
            >
              {article.subtitle}
            </p>
          )}
          <p
            className={`mt-3 max-w-3xl text-[19px] sm:text-[21px] leading-snug text-[var(--ink-muted)] ${
              lang === "bn" ? "font-bengali" : "font-sans"
            }`}
          >
            {article.excerpt}
          </p>
        </div>

        <ArticleReader
          article={article}
          pageNumber={printMeta.pageNumber}
          columnInches={printMeta.columnInches}
          redPencilNote={printMeta.redPencilNote}
          formattedDate={formattedDate}
          formattedUpdatedDate={formattedUpdatedDate}
          updatedAtIso={hasMeaningfulUpdate ? article.updatedAt : undefined}
          categoryName={categoryLabel ?? article.category}
          lang={lang}
          keyPoints={article.keyPoints}
          faqs={article.faqs}
          bodyBlocks={article.bodyBlocks}
          sources={article.sources}
          coverImageAlt={article.coverImageAlt}
          authorBio={article.authorBio}
        />
      </article>

      {sameSection.length > 0 && (
        <section
          aria-labelledby="more-section-heading"
          className="mt-10 border-t-2 border-[var(--ink)] pt-5"
        >
          <h2
            id="more-section-heading"
            className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]"
          >
            More in {category?.name ?? article.category}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sameSection.map((item) => {
              const m = getArticlePrintMeta(item.slug);
              return (
                <article
                  key={item.slug}
                  className="group border-b border-[var(--rule)] pb-4 sm:border-b-0 sm:pb-0"
                >
                  <p className="font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                    {item.kicker || item.category}
                  </p>
                  <h3 className="mt-1 font-editorial text-[22px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                    <Link href={`/${lang}/news/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="mt-1.5 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/${lang}/news/${item.slug}`}
                    className="mt-2 inline-block font-mono-meta text-[14px] text-[var(--cobalt)] hover:underline"
                  >
                    Continued on p. {m.pageNumber} &rarr;
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {alsoInEdition.length > 0 && (
        <section
          aria-labelledby="also-edition-heading"
          className="mt-8 border-t border-[var(--ink)] pt-5"
        >
          <h2
            id="also-edition-heading"
            className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]"
          >
            Also in this Edition
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {alsoInEdition.map((item) => {
              const m = getArticlePrintMeta(item.slug);
              return (
                <article key={item.slug} className="group">
                  <p className="font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                    {item.kicker || item.category}
                  </p>
                  <h3 className="mt-1 font-editorial text-[20px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                    <Link href={`/${lang}/news/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <Link
                    href={`/${lang}/news/${item.slug}`}
                    className="mt-1.5 inline-block font-mono-meta text-[13.5px] text-[var(--cobalt)] hover:underline"
                  >
                    Continued on p. {m.pageNumber} &rarr;
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

export default function LocalizedNewsPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  return (
    <Suspense fallback={<ArticleLoadingFallback />}>
      <NewsArticleContent params={params} />
    </Suspense>
  );
}
