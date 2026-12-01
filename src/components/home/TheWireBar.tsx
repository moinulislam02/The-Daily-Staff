"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Scissors, Check } from "lucide-react";
import { WIRE_DISPATCHES } from "@/data/broadsheet";

export function TheWireBar() {
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = WIRE_DISPATCHES[index] ?? WIRE_DISPATCHES[0];

  const handleTearAndShare = async () => {
    try {
      const shareUrl = `${window.location.origin}/article/${current.slug}`;
      await navigator.clipboard.writeText(`${current.time} — ${current.text} (${shareUrl})`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      aria-label="The wire latest dispatches"
      className="border-b border-[var(--ink)] bg-[var(--ink-wash)] px-3 py-2"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-baseline gap-2.5">
          <span className="shrink-0 bg-[var(--vermilion)] px-2 py-0.5 font-mono-meta text-[13px] font-semibold uppercase tracking-wider text-white">
            The wire
          </span>
          <span className="shrink-0 font-mono-meta text-[14.5px] font-semibold text-[var(--ink)]">
            {current.time}
          </span>
          <Link
            href={`/article/${current.slug}`}
            className="truncate font-sans text-[16.5px] font-medium text-[var(--ink)] hover:text-[var(--cobalt)] hover:underline"
          >
            {current.text}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2 font-mono-meta text-[14px]">
          <div className="flex items-center border border-[var(--rule)]">
            <button
              type="button"
              onClick={() =>
                setIndex((i) => (i - 1 + WIRE_DISPATCHES.length) % WIRE_DISPATCHES.length)
              }
              aria-label="Previous wire bulletin"
              className="px-2 py-1 text-[var(--ink)] hover:bg-[var(--ink-wash)] cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="border-x border-[var(--rule)] px-2 py-1 text-[13px] text-[var(--ink-muted)]">
              {index + 1}/{WIRE_DISPATCHES.length}
            </span>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % WIRE_DISPATCHES.length)}
              aria-label="Next wire bulletin"
              className="px-2 py-1 text-[var(--ink)] hover:bg-[var(--ink-wash)] cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleTearAndShare}
            className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--paper)] px-3 py-1 text-[14px] text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[var(--cobalt)]" aria-hidden="true" />
                <span>Clipped!</span>
              </>
            ) : (
              <>
                <Scissors className="h-3 w-3" aria-hidden="true" />
                <span>Tear off &amp; share</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
