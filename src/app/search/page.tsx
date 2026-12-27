import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { getArticlePrintMeta, searchArticles } from "@/lib/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "The Morgue — Search Archive",
  description: "Search The Daily Staff editions, articles, and dispatches.",
  robots: {
    index: false,
    follow: true,
  },
};

async function SearchResultsView({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q = "", category = "all" } = await searchParams;
  const results = searchArticles(q, category);

  return (
    <div>
      <form
        action="/search"
        method="GET"
        className="flex flex-col gap-3 border border-[var(--ink)] bg-[var(--ink-wash)] p-4 sm:flex-row sm:items-center"
      >
        <div className="flex flex-1 items-center gap-2 border border-[var(--ink)] bg-[var(--paper)] px-3 py-1.5">
          <Search className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Search headlines, reporters, districts..."
            aria-label="Search query"
            className="w-full bg-transparent font-editorial text-sm text-[var(--ink)] focus:outline-none"
          />
        </div>
        <select
          name="category"
          defaultValue={category}
          aria-label="Filter by section"
          className="h-9 border border-[var(--ink)] bg-[var(--paper)] px-3 font-mono-meta text-xs text-[var(--ink)]"
        >
          <option value="all">All Sections</option>
          {CATEGORIES.filter((c) => c.slug !== "news").map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="h-9 bg-[var(--ink)] px-5 font-mono-meta text-xs uppercase tracking-wider text-[var(--paper)] hover:opacity-90 cursor-pointer"
        >
          Search
        </button>
      </form>

      <p className="mt-5 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
        {results.length} {results.length === 1 ? "clipping" : "clippings"}
        {q ? ` matching "${q}"` : ""}
        {category !== "all" ? ` · ${category}` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-4 border border-[var(--ink)] p-8 text-center">
          <p className="font-editorial text-lg font-bold text-[var(--ink)]">
            No matching clippings found
          </p>
          <p className="mt-1 font-editorial italic text-sm text-[var(--ink-muted)]">
            Try searching for &ldquo;climate&rdquo;, &ldquo;Dhaka&rdquo;, &ldquo;Padma&rdquo;, or &ldquo;cricket&rdquo;.
          </p>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[var(--rule)] border-t border-[var(--ink)]">
          {results.map((item) => {
            const meta = getArticlePrintMeta(item.slug);
            return (
              <li key={item.slug} className="py-5">
                <article className="group flex flex-col gap-4 sm:flex-row sm:items-start">
                  <Link href={`/en/news/${item.slug}`} className="newsprint-photo-frame shrink-0 sm:w-48">
                    <Image
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      width={240}
                      height={150}
                      quality={75}
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="newsprint-photo aspect-[16/10] w-full object-cover object-[center_22%]"
                    />
                  </Link>
                  <div className="flex-1">
                    <p className="font-mono-meta text-[12.5px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                      {item.kicker || item.category} · p. {meta.pageNumber}
                    </p>
                    <h2 className="mt-1 font-editorial text-[22px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                      <Link href={`/en/news/${item.slug}`}>{item.title}</Link>
                    </h2>
                    <p className="mt-1.5 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                      {item.excerpt}
                    </p>
                    <p className="mt-2 font-mono-meta text-[12.5px] text-[var(--ink-muted)]">
                      By {item.author.name} · {item.readTime}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  return (
    <div className="py-6 max-w-4xl">
      <Breadcrumbs
        className="mb-4"
        items={[
          { name: "Front Page", href: "/" },
          { name: "The Morgue — Search" },
        ]}
      />
      <div className="mb-6 border-b-2 border-[var(--ink)] pb-4">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Editorial Archive
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl text-[var(--ink)]">
          The Morgue
        </h1>
      </div>

      <Suspense
        fallback={
          <div className="py-10 font-mono-meta text-xs text-[var(--ink-muted)]">
            Searching archive...
          </div>
        }
      >
        <SearchResultsView searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
