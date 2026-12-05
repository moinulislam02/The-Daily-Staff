"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Bookmark, Check, Copy, Printer, Send } from "lucide-react";
import { Article } from "@/data/articles";
import { useBookmarks } from "@/components/BookmarkProvider";
import { ZoomableArticlePhoto } from "@/components/ZoomableArticlePhoto";

interface CommentEntry {
  id: string;
  author: string;
  text: string;
  date: string;
}

interface ArticleReaderProps {
  article: Article;
  pageNumber: number;
  columnInches: number;
  redPencilNote: string;
  formattedDate: string;
  categoryName: string;
}

export function ArticleReader({
  article,
  pageNumber,
  columnInches,
  redPencilNote,
  formattedDate,
  categoryName,
}: ArticleReaderProps) {
  const { isBookmarked, toggleBookmark, hydrated } = useBookmarks();
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg">("md");
  const [copied, setCopied] = useState(false);

  const storageKey = `daily-staff-comments:${article.slug}`;
  const commentsEvent = `daily-staff-comments-change:${article.slug}`;

  const rawComments = useSyncExternalStore(
    (callback) => {
      window.addEventListener("storage", callback);
      window.addEventListener(commentsEvent, callback);
      return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(commentsEvent, callback);
      };
    },
    () => {
      try {
        return window.localStorage.getItem(storageKey) ?? "[]";
      } catch {
        return "[]";
      }
    },
    () => "[]"
  );

  let comments: CommentEntry[] = [];
  try {
    const parsed = JSON.parse(rawComments);
    if (Array.isArray(parsed)) comments = parsed;
  } catch {
    comments = [];
  }

  const [name, setName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");

  const saved = hydrated ? isBookmarked(article.slug) : false;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanText = commentText.trim();
    if (!cleanName || cleanText.length < 4) {
      setCommentError("Please enter your name and a letter of at least 4 characters.");
      return;
    }
    setCommentError("");
    const entry: CommentEntry = {
      id: `${Date.now()}`,
      author: cleanName,
      text: cleanText,
      date: "Today",
    };
    const next = [entry, ...comments];
    setName("");
    setCommentText("");
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(commentsEvent));
    } catch {
      // Ignore storage error
    }
  };

  const bodySizeClass =
    fontSize === "sm"
      ? "text-[17.5px] leading-[1.74]"
      : fontSize === "lg"
      ? "text-[21.5px] leading-[1.82]"
      : "text-[19px] leading-[1.78]";

  return (
    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Particulars Rail (matching reference Story Grid -> Particulars) */}
      <aside aria-label="Story particulars" className="lg:col-span-3 space-y-5">
        <div className="border-t border-[var(--ink)] pt-3 space-y-4">
          <div>
            <p className="font-mono-meta text-[13px] uppercase tracking-widest text-[var(--ink-muted)]">
              By
            </p>
            <p className="mt-0.5 font-editorial text-xl font-bold text-[var(--ink)]">
              {article.author.name}
            </p>
            <p className="font-sans text-[14.5px] text-[var(--ink-muted)]">
              {article.author.role}
            </p>
          </div>

          <dl className="divide-y divide-[var(--rule)] border-t border-[var(--rule)] font-mono-meta text-[14px]">
            <div className="py-2 flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)] uppercase">Published</dt>
              <dd className="text-right text-[var(--ink)]">{formattedDate}</dd>
            </div>
            <div className="py-2 flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)] uppercase">Section</dt>
              <dd className="text-right">
                <Link
                  href={`/category/${article.category}`}
                  className="text-[var(--cobalt)] hover:underline"
                >
                  {categoryName}
                </Link>
              </dd>
            </div>
            <div className="py-2 flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)] uppercase">Edition</dt>
              <dd className="text-right text-[var(--ink)]">No. 215 · p. {pageNumber}</dd>
            </div>
            <div className="py-2 flex justify-between gap-2">
              <dt className="text-[var(--ink-muted)] uppercase">Column inches</dt>
              <dd className="text-right text-[var(--ink)]">{columnInches}&Prime;</dd>
            </div>
          </dl>

          {/* Red Pencil Desk Note */}
          <div className="border border-[var(--vermilion)] bg-[var(--ink-wash)] p-3.5">
            <p className="font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
              Red Pencil
            </p>
            <p className="mt-1 font-sans text-[15px] leading-snug text-[var(--ink)]">
              {redPencilNote}
            </p>
          </div>

          {/* Interactive Reader Controls */}
          <div className="no-print space-y-2 border-t border-[var(--rule)] pt-3 font-mono-meta text-[14px]">
            <button
              type="button"
              onClick={() => toggleBookmark(article.slug)}
              aria-pressed={saved}
              className={`flex w-full items-center justify-center gap-1.5 border px-3 py-1.5 uppercase tracking-wider cursor-pointer transition-colors ${
                saved
                  ? "border-[var(--vermilion)] bg-[var(--vermilion)] text-white"
                  : "border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink-wash)]"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{saved ? "Clipped to List" : "Clip Story"}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-1 border border-[var(--rule)] bg-[var(--paper)] px-2 py-1.5 text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[var(--cobalt)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1 border border-[var(--rule)] bg-[var(--paper)] px-2 py-1.5 text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
              >
                <Printer className="h-3 w-3" aria-hidden="true" />
                <span>Print</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-1" role="group" aria-label="Text size">
              <span className="text-[10px] uppercase text-[var(--ink-muted)]">Type size</span>
              <div className="flex gap-1">
                {(["sm", "md", "lg"] as const).map((sz, i) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontSize(sz)}
                    aria-pressed={fontSize === sz}
                    className={`border px-2 py-0.5 text-[11px] cursor-pointer ${
                      fontSize === sz
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                        : "border-[var(--rule)] text-[var(--ink)]"
                    }`}
                  >
                    {i === 0 ? "A-" : i === 1 ? "A" : "A+"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Story Body */}
      <div className="lg:col-span-9 lg:border-l lg:border-[var(--rule)] lg:pl-8">
        <div className="mb-6 max-w-[820px]">
          <ZoomableArticlePhoto
            src={article.image}
            alt={article.title}
            caption={article.imageCaption}
            credit={article.imageCredit}
            sizes="(max-width: 1024px) 100vw, 820px"
          />
        </div>
        <div className={`max-w-[68ch] font-sans space-y-5 text-[var(--ink)] ${bodySizeClass}`}>
          {article.content.map((para, idx) => (
            <React.Fragment key={idx}>
              <p
                className={
                  idx === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-masthead first-letter:text-5xl first-letter:leading-none first-letter:text-[var(--vermilion)]"
                    : ""
                }
              >
                {para}
              </p>
              {idx === 1 && article.pullQuote && (
                <blockquote className="my-6 border-y border-[var(--ink)] bg-[var(--ink-wash)] px-5 py-4 font-editorial text-xl font-bold italic leading-snug text-[var(--ink)]">
                  &ldquo;{article.pullQuote}&rdquo;
                </blockquote>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Topic Index */}
        <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[var(--rule)] pt-4">
          <span className="font-mono-meta text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
            Filed under:
          </span>
          {article.tags.map((tag) => (
            <Link
              key={tag}
              href={`/search?q=${encodeURIComponent(tag)}`}
              className="border border-[var(--rule)] bg-[var(--ink-wash)] px-2.5 py-0.5 font-mono-meta text-[11px] text-[var(--ink)] hover:border-[var(--ink)]"
            >
              {tag}
            </Link>
          ))}
        </div>

        {/* Letters & Reader Responses */}
        <section aria-labelledby="letters-heading" className="no-print mt-8 border-t border-[var(--ink)] pt-5 max-w-[66ch]">
          <h2 id="letters-heading" className="font-editorial text-xl font-bold text-[var(--ink)]">
            Letters on this report ({comments.length})
          </h2>

          <form onSubmit={handleCommentSubmit} className="mt-3 space-y-3 border border-[var(--rule)] bg-[var(--ink-wash)] p-4">
            <div>
              <label htmlFor="comment-name" className="block font-mono-meta text-[11px] uppercase text-[var(--ink-muted)]">
                Name &amp; Neighbourhood
              </label>
              <input
                id="comment-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Tariqul Hasan, Dhanmondi"
                className="mt-1 w-full border border-[var(--ink)] bg-[var(--paper)] px-3 py-2 font-sans text-[15px] text-[var(--ink)]"
              />
            </div>
            <div>
              <label htmlFor="comment-text" className="block font-mono-meta text-[11px] uppercase text-[var(--ink-muted)]">
                Letter
              </label>
              <textarea
                id="comment-text"
                rows={3}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a concise response to the editors..."
                className="mt-1 w-full border border-[var(--ink)] bg-[var(--paper)] px-3 py-2 font-sans text-[15px] text-[var(--ink)]"
              />
            </div>
            {commentError && (
              <p className="font-mono-meta text-xs text-[var(--vermilion)]">{commentError}</p>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[var(--ink)] px-4 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--paper)] hover:opacity-90 cursor-pointer"
            >
              <Send className="h-3 w-3" aria-hidden="true" />
              <span>Send Letter</span>
            </button>
          </form>

          {comments.length > 0 && (
            <ul className="mt-4 divide-y divide-[var(--rule)]">
              {comments.map((c) => (
                <li key={c.id} className="py-3">
                  <div className="flex items-center justify-between font-mono-meta text-[12px]">
                    <span className="font-semibold text-[var(--ink)]">{c.author}</span>
                    <span className="text-[var(--ink-muted)]">{c.date}</span>
                  </div>
                  <p className="mt-1 font-sans text-[15.5px] leading-relaxed text-[var(--ink)]">{c.text}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
