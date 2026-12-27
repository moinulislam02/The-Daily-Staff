"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { EDITION_INFO } from "@/data/broadsheet";
import { TrackedEmailLink } from "@/components/TrackedEmailLink";

const PAPER_LINKS = [
  { href: "/about", label: "Staff & standards" },
  { href: "/corrections", label: "Corrections" },
  { href: "/subscribe", label: "Home delivery" },
  { href: "/regional", label: "Regional editions" },
  { href: "/search", label: "The Morgue" },
  { href: "/saved", label: "Saved clippings" },
];

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="deferred-section mt-4">
      {/* Classic Journalist -30- Endmark */}
      <div className="flex items-center gap-4 py-4">
        <div className="h-px flex-1 bg-[var(--rule)]" />
        <span className="font-mono-meta text-[15px] font-semibold tracking-widest text-[var(--ink-muted)]">
          &#9670; &nbsp;-30-&nbsp; &#9670;
        </span>
        <div className="h-px flex-1 bg-[var(--rule)]" />
      </div>

      {/* 3-Column Colophon */}
      <div className="border-t-2 border-[var(--ink)] pt-6 grid grid-cols-1 gap-8 md:grid-cols-12 font-sans text-[15.5px]">
        <div className="md:col-span-4 space-y-2">
          <Link
            href="/"
            className="inline-block font-masthead uppercase text-4xl sm:text-5xl tracking-tight text-[var(--ink)]"
          >
            The Daily Staff
          </Link>
          <p className="font-sans text-[15.5px] text-[var(--ink-muted)]">{EDITION_INFO.motto}</p>
          <p className="font-mono-meta text-[13.5px] text-[var(--ink-muted)] pt-1">
            <TrackedEmailLink
              email={EDITION_INFO.email}
              location="site_footer"
              className="hover:text-[var(--cobalt)] hover:underline"
            />
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-mono-meta text-[14px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
            The Paper
          </h2>
          <ul className="space-y-2 text-[15.5px]">
            {PAPER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[var(--ink)] hover:text-[var(--cobalt)] hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-mono-meta text-[14px] font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
              About This Edition
            </h2>
            <p className="text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
              Published daily. News reporting is separated strictly from commentary and letters. Photographed dispatches are sourced from archival and public-domain news collections; reader clippings and letters are stored locally in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rule)] pt-3 font-mono-meta text-[14px] text-[var(--ink-muted)]">
            <span>&copy; 2026 The Daily Staff · Edition No. {EDITION_INFO.issueNumber}</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] px-3.5 py-1.5 text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              <span>Top of sheet</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
