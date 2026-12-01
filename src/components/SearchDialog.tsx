"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight } from "lucide-react";
import { searchArticles, getArticlePrintMeta } from "@/lib/articles";

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchArticles(query).slice(0, 7);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="morgue-dialog-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[min(94vw,44rem)] max-h-[85dvh] rounded-none border-2 border-[var(--ink)] bg-[var(--paper)] p-0 text-[var(--ink)] shadow-2xl open:flex open:flex-col"
    >
      <div className="flex items-center justify-between border-b border-[var(--ink)] bg-[var(--ink-wash)] px-5 py-3">
        <div>
          <p className="font-mono-meta text-[10px] uppercase tracking-widest text-[var(--vermilion)]">
            Newspaper Archive
          </p>
          <h1 id="morgue-dialog-title" className="font-editorial text-xl font-bold text-[var(--ink)]">
            The Morgue — Search The Daily Staff
          </h1>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close search dialog"
          className="inline-flex h-8 w-8 items-center justify-center border border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="border-b border-[var(--rule)] p-4">
        <div className="flex items-center gap-2 border border-[var(--ink)] bg-[var(--paper)] px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dispatches, districts, topics, or reporters..."
            aria-label="Search articles"
            className="w-full bg-transparent font-editorial text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 bg-[var(--ink)] px-4 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--paper)] hover:opacity-90"
          >
            Search
          </button>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono-meta text-[11px] text-[var(--ink-muted)]">
          <span>Index:</span>
          {["Climate", "Metro Rail", "Padma Bridge", "Cricket", "RMG", "Dhaka"].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="border border-[var(--rule)] bg-[var(--ink-wash)] px-2 py-0.5 text-[var(--ink)] hover:border-[var(--ink)]"
            >
              {term}
            </button>
          ))}
        </div>
      </form>

      <div className="overflow-y-auto p-4">
        {!query.trim() ? (
          <p className="py-6 text-center font-editorial italic text-sm text-[var(--ink-muted)]">
            Type a headline, reporter name, or district to search today&apos;s edition and archive.
          </p>
        ) : results.length === 0 ? (
          <p className="py-6 text-center font-editorial italic text-sm text-[var(--ink-muted)]">
            No clippings matched &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <ul className="divide-y divide-[var(--rule)]">
            {results.map((item) => {
              const meta = getArticlePrintMeta(item.slug);
              return (
                <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    href={`/article/${item.slug}`}
                    onClick={() => onClose()}
                    className="group flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[var(--vermilion)]">
                        {item.kicker || item.category} · p. {meta.pageNumber}
                      </p>
                      <h2 className="mt-0.5 font-editorial text-base font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 font-editorial text-xs text-[var(--ink-muted)] line-clamp-1">
                        {item.excerpt}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono-meta text-[11px] text-[var(--cobalt)]">
                      Read &rarr;
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {query.trim() && results.length > 0 && (
        <div className="border-t border-[var(--ink)] bg-[var(--ink-wash)] px-5 py-3 flex justify-between items-center font-mono-meta text-[11px]">
          <span className="text-[var(--ink-muted)]">Top {results.length} clippings</span>
          <Link
            href={`/search?q=${encodeURIComponent(query.trim())}`}
            onClick={() => onClose()}
            className="inline-flex items-center gap-1 text-[var(--cobalt)] hover:underline"
          >
            Open full archive search <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </dialog>
  );
}
