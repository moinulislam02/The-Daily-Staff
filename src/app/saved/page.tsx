"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Bookmark, Trash2 } from "lucide-react";
import { useBookmarks } from "@/components/BookmarkProvider";
import { getArticleBySlug, getArticlePrintMeta } from "@/lib/articles";
import { Article } from "@/data/articles";

export default function SavedArticlesPage() {
  const { savedSlugs, toggleBookmark, hydrated } = useBookmarks();

  const savedArticles = savedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is Article => Boolean(a));

  return (
    <div className="py-6 max-w-4xl">
      <div className="mb-6 border-b-2 border-[var(--ink)] pb-4 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
            Personal Folder
          </p>
          <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl text-[var(--ink)]">
            Saved Clippings
          </h1>
        </div>
        <span className="border border-[var(--ink)] bg-[var(--ink-wash)] px-3 py-1 font-mono-meta text-xs text-[var(--ink)]">
          {hydrated ? savedArticles.length : 0} Clipped
        </span>
      </div>

      {!hydrated ? (
        <p className="py-10 font-mono-meta text-xs text-[var(--ink-muted)]">
          Opening your clippings folder...
        </p>
      ) : savedArticles.length === 0 ? (
        <div className="border border-[var(--ink)] bg-[var(--ink-wash)] p-10 text-center">
          <Bookmark className="mx-auto h-7 w-7 text-[var(--vermilion)]" aria-hidden="true" />
          <h2 className="mt-3 font-editorial text-2xl font-bold text-[var(--ink)]">
            Your clippings folder is empty
          </h2>
          <p className="mt-1.5 font-editorial italic text-sm text-[var(--ink-muted)]">
            Open any story and press &ldquo;Clip Story&rdquo; to keep dispatches here.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block bg-[var(--ink)] px-5 py-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--paper)]"
          >
            Return to Front Page &rarr;
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--rule)] border-t border-[var(--ink)]">
          {savedArticles.map((article) => {
            const meta = getArticlePrintMeta(article.slug);
            return (
              <li
                key={article.slug}
                className="py-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start flex-1">
                  <Link
                    href={`/article/${article.slug}`}
                    className="newsprint-photo-frame shrink-0 sm:w-44"
                  >
                    <Image
                      src={article.image}
                      alt={article.title}
                      width={200}
                      height={125}
                      quality={75}
                      sizes="(max-width: 640px) 100vw, 176px"
                      className="newsprint-photo aspect-[16/10] w-full object-cover object-[center_22%]"
                    />
                  </Link>
                  <div>
                    <p className="font-mono-meta text-[12.5px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                      {article.kicker || article.category} · p. {meta.pageNumber}
                    </p>
                    <h2 className="mt-1 font-editorial text-[21px] font-bold leading-snug text-[var(--ink)] hover:text-[var(--cobalt)]">
                      <Link href={`/article/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="mt-1 font-sans text-[15px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleBookmark(article.slug)}
                  aria-label={`Remove ${article.title}`}
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--rule)] px-3 py-1.5 font-mono-meta text-[11px] text-[var(--ink)] hover:border-[var(--vermilion)] hover:text-[var(--vermilion)] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Discard</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
