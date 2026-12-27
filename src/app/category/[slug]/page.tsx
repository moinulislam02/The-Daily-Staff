import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { getArticlePrintMeta } from "@/lib/articles";
import { getLiveArticlesByCategory } from "@/lib/articles-service";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { InFocusGallery } from "@/components/home/InFocusGallery";
import { RegionalFilterBar } from "@/components/home/RegionalFilterBar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DEFAULT_OG_IMAGE, SITE_NAME, slugifyAuthor } from "@/lib/seo";

const PAGE_SIZE = 16;

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

function buildCategoryPath(slug: string, sub?: string, page = 1): string {
  const params = new URLSearchParams();
  if (sub) params.set("sub", sub);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/category/${slug}?${qs}` : `/category/${slug}`;
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string; page?: string }>;
}): Promise<Metadata> {
  const [{ slug }, { sub, page }] = await Promise.all([params, searchParams]);
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    return {
      title: "Section Not Found",
      robots: { index: false, follow: true },
    };
  }

  const activeSub = sub?.trim().toLowerCase() || undefined;
  const pageNum = Math.max(1, Number.parseInt(page ?? "1", 10) || 1);
  const articles = await getLiveArticlesByCategory(cat.slug, activeSub);
  const subObj = activeSub
    ? cat.subcategories?.find((s) => s.slug === activeSub)
    : undefined;

  const isEmpty = articles.length === 0 && cat.slug !== "photos";
  const canonical = buildCategoryPath(cat.slug, activeSub, pageNum);
  const titleBase = subObj ? `${subObj.name} — ${cat.name}` : cat.name;
  const title = pageNum > 1 ? `${titleBase} (Page ${pageNum})` : titleBase;
  const leadImage = articles[0]?.image || DEFAULT_OG_IMAGE;

  return {
    title,
    description: cat.description,
    alternates: {
      canonical,
    },
    ...(isEmpty
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: cat.description,
      type: "website",
      siteName: SITE_NAME,
      url: canonical,
      images: [
        {
          url: leadImage,
          alt: `${cat.name} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description: cat.description,
      images: [leadImage],
    },
  };
}

function CategoryFallback() {
  return (
    <div className="py-6 animate-pulse space-y-6">
      <div className="h-16 w-64 bg-[var(--ink-wash)]" />
      <div className="h-72 w-full bg-[var(--ink-wash)]" />
    </div>
  );
}

async function CategoryPageContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string; page?: string }>;
}) {
  const [{ slug }, { sub, page }] = await Promise.all([params, searchParams]);
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const activeSub = sub?.trim().toLowerCase() || undefined;
  const subObj = activeSub
    ? category.subcategories?.find((s) => s.slug === activeSub)
    : undefined;

  const articles = await getLiveArticlesByCategory(category.slug, activeSub);
  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number.parseInt(page ?? "1", 10) || 1)
  );

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pageArticles = articles.slice(startIdx, startIdx + PAGE_SIZE);
  const lead = currentPage === 1 ? pageArticles[0] : undefined;
  const rest = currentPage === 1 ? pageArticles.slice(1) : pageArticles;

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });

  const breadcrumbItems = [
    { name: "Front Page", href: "/" },
    ...(subObj
      ? [
          { name: category.name, href: `/category/${category.slug}` },
          { name: subObj.name },
        ]
      : [{ name: category.name }]),
  ];

  return (
    <div className="py-6">
      <Breadcrumbs items={breadcrumbItems} className="mb-4" />

      {/* Section Head */}
      <div className="border-b-2 border-[var(--ink)] pb-4 mb-6">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Section Desk · No. 215
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl tracking-tight text-[var(--ink)]">
          {subObj ? `${category.name}: ${subObj.name}` : category.name}
        </h1>
        <p className="mt-1.5 max-w-2xl font-sans text-[16px] text-[var(--ink-muted)]">
          {category.description}
        </p>

        {category.subcategories && category.subcategories.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 font-mono-meta text-[12.5px]">
            <Link
              href={`/category/${category.slug}`}
              className={`border px-2.5 py-1 uppercase tracking-wider transition-colors ${
                !activeSub
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                  : "border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)]"
              }`}
            >
              All {category.name}
            </Link>
            {category.subcategories.map((sc) => (
              <Link
                key={sc.slug}
                href={`/category/${category.slug}?sub=${encodeURIComponent(sc.slug)}`}
                className={`border px-2.5 py-1 uppercase tracking-wider transition-colors ${
                  activeSub === sc.slug
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                    : "border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {sc.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      {category.slug === "photos" && (
        <div className="mb-8 border-b border-[var(--ink)] pb-6">
          <InFocusGallery hideHeading />
        </div>
      )}

      {(category.slug === "bangladesh" || category.slug === "news") && (
        <div className="mb-6">
          <RegionalFilterBar />
        </div>
      )}

      {articles.length === 0 && (
        <p className="border border-[var(--rule)] bg-[var(--ink-wash)] p-6 font-sans text-[16px] text-[var(--ink-muted)]">
          No published dispatches in this subsection yet.{" "}
          {activeSub && (
            <Link
              href={`/category/${category.slug}`}
              className="text-[var(--cobalt)] hover:underline"
            >
              View all {category.name} stories &rarr;
            </Link>
          )}
        </p>
      )}

      {/* Section Lead */}
      {lead && (
        <article className="group grid grid-cols-1 gap-7 border-b border-[var(--ink)] pb-6 mb-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Link href={`/en/news/${lead.slug}`} className="block">
              <EditorialPhoto
                src={lead.image}
                alt={lead.coverImageAlt ?? lead.title}
                caption={lead.imageCaption}
                credit={lead.imageCredit}
                sizes="(max-width: 1024px) 100vw, 58vw"
                aspectClass="aspect-[16/10]"
                maxHeightClass="max-h-[480px]"
                priority
              />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono-meta text-[12.5px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
              {lead.kicker || category.name}
            </p>
            <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold leading-tight text-[var(--ink)] group-hover:text-[var(--cobalt)]">
              <Link href={`/en/news/${lead.slug}`}>{lead.title}</Link>
            </h2>
            <p className="mt-2 font-sans text-[17px] leading-snug text-[var(--ink-muted)]">
              {lead.excerpt}
            </p>
            <p className="mt-2.5 font-sans text-[16px] leading-relaxed text-[var(--ink)] line-clamp-3">
              {lead.content[0]}
            </p>
            <p className="mt-2.5 font-mono-meta text-[12px] text-[var(--ink-muted)]">
              By{" "}
              <Link
                href={`/author/${slugifyAuthor(lead.author.name)}`}
                className="text-[var(--ink)] hover:text-[var(--cobalt)] hover:underline"
              >
                {lead.author.name}
              </Link>{" "}
              · <time dateTime={lead.publishedAt}>{dateFormatter.format(new Date(lead.publishedAt))}</time>
            </p>
            <Link
              href={`/en/news/${lead.slug}`}
              className="mt-3 inline-block font-mono-meta text-[13px] text-[var(--cobalt)] hover:underline"
            >
              Continued on p. {getArticlePrintMeta(lead.slug).pageNumber} &rarr;
            </Link>
          </div>
        </article>
      )}

      {/* Section Stories Grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rest.map((item) => {
            const meta = getArticlePrintMeta(item.slug);
            return (
              <article
                key={item.slug}
                className="group flex flex-col justify-between border-b border-[var(--rule)] pb-5 sm:border-b-0 sm:pb-0"
              >
                <div>
                  <Link href={`/en/news/${item.slug}`} className="block">
                    <EditorialPhoto
                      src={item.image}
                      alt={item.coverImageAlt ?? item.title}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      aspectClass="aspect-[16/10]"
                    />
                  </Link>
                  <p className="mt-3 font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                    {item.kicker || category.name}
                  </p>
                  <h3 className="mt-1 font-editorial text-[22px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                    <Link href={`/en/news/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="mt-1.5 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                    {item.excerpt}
                  </p>
                  <p className="mt-2 font-mono-meta text-[12px] text-[var(--ink-muted)]">
                    <Link
                      href={`/author/${slugifyAuthor(item.author.name)}`}
                      className="hover:text-[var(--cobalt)] hover:underline"
                    >
                      {item.author.name}
                    </Link>{" "}
                    · <time dateTime={item.publishedAt}>{dateFormatter.format(new Date(item.publishedAt))}</time>
                  </p>
                </div>
                <Link
                  href={`/en/news/${item.slug}`}
                  className="mt-2.5 inline-block font-mono-meta text-[14px] text-[var(--cobalt)] hover:underline"
                >
                  Continued on p. {meta.pageNumber} &rarr;
                </Link>
              </article>
            );
          })}
        </div>
      )}

      {/* Crawlable Pagination (Checklist B4, B5) */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ink)] pt-4 font-mono-meta text-[13px]"
        >
          <span className="text-[var(--ink-muted)]">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            {currentPage > 1 && (
              <Link
                href={buildCategoryPath(category.slug, activeSub, currentPage - 1)}
                rel="prev"
                className="border border-[var(--ink)] px-3 py-1.5 text-[var(--ink)] hover:bg-[var(--ink-wash)]"
              >
                &larr; Previous
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <Link
                key={num}
                href={buildCategoryPath(category.slug, activeSub, num)}
                aria-current={num === currentPage ? "page" : undefined}
                className={`border px-3 py-1.5 ${
                  num === currentPage
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)] font-semibold"
                    : "border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {num}
              </Link>
            ))}
            {currentPage < totalPages && (
              <Link
                href={buildCategoryPath(category.slug, activeSub, currentPage + 1)}
                rel="next"
                className="border border-[var(--ink)] px-3 py-1.5 text-[var(--ink)] hover:bg-[var(--ink-wash)]"
              >
                Next &rarr;
              </Link>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}

export default function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sub?: string; page?: string }>;
}) {
  return (
    <Suspense fallback={<CategoryFallback />}>
      <CategoryPageContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
