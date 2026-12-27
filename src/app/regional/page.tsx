import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DIVISIONS } from "@/data/divisions";
import { getArticlePrintMeta, getRegionalArticles } from "@/lib/articles";
import { RegionalFilterBar } from "@/components/home/RegionalFilterBar";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE_NAME, slugifyAuthor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Regional Dispatches",
  description:
    "Dispatches filed by bureau correspondents across all eight divisions of Bangladesh.",
  alternates: {
    canonical: "/regional",
  },
  openGraph: {
    title: `Regional Dispatches | ${SITE_NAME}`,
    description:
      "Dispatches filed by bureau correspondents across all eight divisions of Bangladesh.",
    url: "/regional",
    type: "website",
  },
};

async function RegionalResults({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; district?: string }>;
}) {
  const { division = "", district = "" } = await searchParams;
  const articles = getRegionalArticles(division || undefined, district || undefined);

  return (
    <div>
      <RegionalFilterBar
        key={`${division}-${district}`}
        initialDivision={division}
        initialDistrict={district}
      />

      <div className="mt-4 flex flex-wrap items-center gap-2 font-mono-meta text-[11px]">
        <Link
          href="/regional"
          className={`border px-2.5 py-1 uppercase tracking-wider ${
            !division
              ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
              : "border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)]"
          }`}
        >
          All Divisions
        </Link>
        {DIVISIONS.map((div) => (
          <Link
            key={div.name}
            href={`/regional?division=${encodeURIComponent(div.name)}`}
            className={`border px-2.5 py-1 uppercase tracking-wider ${
              division.toLowerCase() === div.name.toLowerCase()
                ? "border-[var(--vermilion)] bg-[var(--vermilion)] text-white"
                : "border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)]"
            }`}
          >
            {div.name}
          </Link>
        ))}
      </div>

      <p className="mt-5 mb-4 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {articles.length} {articles.length === 1 ? "dispatch" : "dispatches"}
        {division ? ` · ${division}` : ""}
        {district ? ` · ${district}` : ""}
      </p>

      {articles.length === 0 ? (
        <div className="border border-[var(--ink)] bg-[var(--ink-wash)] p-8 text-center">
          <p className="font-editorial text-xl font-bold text-[var(--ink)]">
            No dispatches filed for this district yet
          </p>
          <p className="mt-1 font-editorial italic text-sm text-[var(--ink-muted)]">
            Try viewing all districts within {division || "your division"}.
          </p>
          <Link
            href={division ? `/regional?division=${encodeURIComponent(division)}` : "/regional"}
            className="mt-4 inline-block bg-[var(--ink)] px-4 py-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--paper)]"
          >
            Reset District
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {articles.map((item) => {
            const meta = getArticlePrintMeta(item.slug);
            const dateLabel = new Intl.DateTimeFormat("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              timeZone: "Asia/Dhaka",
            }).format(new Date(item.publishedAt));
            return (
              <article
                key={item.slug}
                className="group flex flex-col justify-between border-b border-[var(--rule)] pb-5 sm:border-b-0 sm:pb-0"
              >
                <div>
                  <Link href={`/en/news/${item.slug}`} className="block">
                    <EditorialPhoto
                      src={item.image}
                      alt={item.title}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      aspectClass="aspect-[16/10]"
                    />
                  </Link>
                  <div className="mt-3 flex items-center justify-between font-mono-meta text-[12.5px] uppercase tracking-wider">
                    <Link
                      href={`/category/${item.category}`}
                      className="text-[var(--vermilion)] font-semibold hover:underline"
                    >
                      {item.kicker || item.category}
                    </Link>
                    <span className="text-[var(--ink-muted)]">
                      {item.district || item.division}
                    </span>
                  </div>
                  <h2 className="mt-1 font-editorial text-[22px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                    <Link href={`/en/news/${item.slug}`}>{item.title}</Link>
                  </h2>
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
                    · <time dateTime={item.publishedAt}>{dateLabel}</time>
                  </p>
                </div>
                <Link
                  href={`/en/news/${item.slug}`}
                  className="mt-2.5 inline-block font-mono-meta text-[13.5px] text-[var(--cobalt)] hover:underline"
                >
                  Continued on p. {meta.pageNumber} &rarr;
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function RegionalPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; district?: string }>;
}) {
  return (
    <div className="py-6">
      <Breadcrumbs
        className="mb-4"
        items={[
          { name: "Front Page", href: "/" },
          { name: "Regional Dispatches" },
        ]}
      />
      <div className="mb-6 border-b-2 border-[var(--ink)] pb-4">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Bureau Network
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl text-[var(--ink)]">
          Regional &amp; District News
        </h1>
        <p className="mt-1.5 max-w-2xl font-editorial italic text-base text-[var(--ink-muted)]">
          Reporting from correspondents across all eight administrative divisions of Bangladesh.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-10 font-mono-meta text-xs text-[var(--ink-muted)]">
            Loading regional dispatches...
          </div>
        }
      >
        <RegionalResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
