import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticles, getArticlePrintMeta } from "@/lib/articles";
import { getLiveArticlesByAuthorSlug } from "@/lib/articles-service";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  buildAuthorJsonLd,
  slugifyAuthor,
} from "@/lib/seo";

export async function generateStaticParams() {
  const seen = new Set<string>();
  const params: Array<{ slug: string }> = [];
  for (const article of getAllArticles()) {
    const slug = slugifyAuthor(article.author.name);
    if (!seen.has(slug)) {
      seen.add(slug);
      params.push({ slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = await getLiveArticlesByAuthorSlug(slug);
  if (!author) {
    return {
      title: "Contributor Not Found",
      robots: { index: false, follow: true },
    };
  }

  const description =
    author.authorBio ||
    `${author.authorName} is a ${author.authorRole} at ${SITE_NAME}. Read their latest reporting and dispatches.`;

  return {
    title: `${author.authorName} — ${author.authorRole}`,
    description,
    alternates: {
      canonical: `/author/${slug}`,
    },
    openGraph: {
      title: `${author.authorName} | ${SITE_NAME}`,
      description,
      type: "profile",
      url: `/author/${slug}`,
      images: [
        {
          url: author.articles[0]?.image || DEFAULT_OG_IMAGE,
          alt: `${author.authorName} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${author.authorName} | ${SITE_NAME}`,
      description,
    },
  };
}

function AuthorFallback() {
  return (
    <div className="py-6 animate-pulse space-y-6">
      <div className="h-12 w-64 bg-[var(--ink-wash)]" />
      <div className="h-64 w-full bg-[var(--ink-wash)]" />
    </div>
  );
}

async function AuthorPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = await getLiveArticlesByAuthorSlug(slug);
  if (!author) notFound();

  const bio =
    author.authorBio ||
    `${author.authorName} covers reporting and analysis for ${SITE_NAME} as ${author.authorRole}.`;

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });

  return (
    <div className="py-6">
      <JsonLd
        data={buildAuthorJsonLd({
          name: author.authorName,
          role: author.authorRole,
          bio,
          slug,
        })}
      />

      <Breadcrumbs
        className="mb-4"
        items={[
          { name: "Front Page", href: "/" },
          { name: "Staff & Standards", href: "/about" },
          { name: author.authorName },
        ]}
      />

      <div className="border-b-2 border-[var(--ink)] pb-5 mb-6">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Correspondent Profile · {author.authorRole}
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl tracking-tight text-[var(--ink)]">
          {author.authorName}
        </h1>
        <p className="mt-2 max-w-2xl font-sans text-[16.5px] leading-relaxed text-[var(--ink-muted)]">
          {bio}
        </p>
        <p className="mt-2 font-mono-meta text-[12px] uppercase tracking-wider text-[var(--ink-muted)]">
          {author.articles.length}{" "}
          {author.articles.length === 1 ? "published dispatch" : "published dispatches"}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {author.articles.map((item) => {
          const meta = getArticlePrintMeta(item.slug);
          const dateLabel = dateFormatter.format(new Date(item.publishedAt));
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
                  <Link href={`/category/${item.category}`} className="hover:underline">
                    {item.kicker || item.category}
                  </Link>
                </p>
                <h2 className="mt-1 font-editorial text-[22px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                  <Link href={`/en/news/${item.slug}`}>{item.title}</Link>
                </h2>
                <p className="mt-1.5 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                  {item.excerpt}
                </p>
                <p className="mt-2 font-mono-meta text-[12px] text-[var(--ink-muted)]">
                  <time dateTime={item.publishedAt}>{dateLabel}</time>
                </p>
              </div>
              <Link
                href={`/en/news/${item.slug}`}
                className="mt-2 inline-block font-mono-meta text-[13.5px] text-[var(--cobalt)] hover:underline"
              >
                Continued on p. {meta.pageNumber} &rarr;
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<AuthorFallback />}>
      <AuthorPageContent params={params} />
    </Suspense>
  );
}
