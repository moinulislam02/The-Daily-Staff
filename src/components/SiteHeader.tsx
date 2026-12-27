"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Menu, X, Search } from "lucide-react";
import { EDITION_INFO } from "@/data/broadsheet";
import { useBookmarks } from "@/components/BookmarkProvider";
import { usePaper } from "@/components/PaperProvider";
import { SearchDialog } from "@/components/SearchDialog";
import { TrackedCtaLink } from "@/components/TrackedCtaLink";

const SECTION_LINKS = [
  { href: "/", label: "Front Page" },
  { href: "/category/bangladesh", label: "Bangladesh" },
  { href: "/category/business", label: "Business" },
  { href: "/category/entertainment", label: "Culture" },
  { href: "/category/tech-startup", label: "Science & Tech" },
  { href: "/category/sports", label: "Sport" },
  { href: "/category/opinion", label: "Opinion" },
  { href: "/category/world", label: "World" },
  { href: "/regional", label: "Regional" },
  { href: "/category/photos", label: "Photos" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isFrontPage = pathname === "/";
  const { savedSlugs, hydrated } = useBookmarks();
  const { paper, cyclePaper } = usePaper();
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);

  const mobileMenuOpen = openMenuPath === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="w-full pt-2">
      {/* Top Edition Strap */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2 font-mono-meta text-[14.5px] text-[var(--ink-muted)]">
        <p className="truncate">{EDITION_INFO.insideSummary}</p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--vermilion)] cursor-pointer font-medium"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>The Morgue</span>
          </button>
          <span aria-hidden="true">·</span>
          <Link href="/saved" className="text-[var(--ink)] hover:text-[var(--vermilion)] font-medium">
            Clippings ({hydrated ? savedSlugs.length : 0})
          </Link>
          <span aria-hidden="true">·</span>
          <TrackedCtaLink
            href="/subscribe"
            label="header_home_delivery"
            location="site_header"
            className="text-[var(--cobalt)] hover:underline font-medium"
          >
            Home delivery
          </TrackedCtaLink>
        </div>
      </div>

      {/* Masthead Title Block */}
      {isFrontPage ? (
        <div className="py-4 sm:py-6 text-center border-b border-[var(--ink)]">
          <Link
            href="/"
            className="letterpress-ink inline-block font-masthead uppercase tracking-[-0.01em] text-[64px] sm:text-[88px] lg:text-[108px] leading-[0.94] text-[var(--ink)] hover:opacity-90 transition-opacity"
          >
            The Daily Staff
          </Link>
          <p className="mt-2.5 font-sans text-[16px] sm:text-[17.5px] text-[var(--ink-muted)]">
            <span aria-hidden="true" className="mr-2 text-[var(--vermilion)]">&#9670;</span>
            {EDITION_INFO.motto}
            <span aria-hidden="true" className="ml-2 text-[var(--vermilion)]">&#9670;</span>
          </p>
        </div>
      ) : (
        <div className="py-3.5 flex items-center justify-between gap-4 border-b border-[var(--ink)]">
          <Link
            href="/"
            className="letterpress-ink font-masthead uppercase tracking-[-0.01em] text-4xl sm:text-5xl leading-none text-[var(--ink)] hover:opacity-85"
          >
            The Daily Staff
          </Link>
          <span className="hidden sm:inline font-sans text-[14.5px] text-[var(--ink-muted)]">
            {EDITION_INFO.motto}
          </span>
        </div>
      )}

      {/* Masthead Metadata Row: Issue | Weather | Price + Paper Switch */}
      <div className="grid grid-cols-1 gap-2 border-b border-[var(--ink)] py-2.5 font-mono-meta text-[14.5px] sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-3 flex items-center justify-between sm:justify-start gap-3">
          <span>
            <strong className="font-semibold">No. {EDITION_INFO.issueNumber}</strong>
          </span>
          <span aria-hidden="true" className="text-[var(--rule)]">
            |
          </span>
          <time dateTime="2026-12-01">{EDITION_INFO.dateLabel}</time>

          <button
            type="button"
            onClick={() => setOpenMenuPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-sections-nav"
            aria-label={mobileMenuOpen ? "Close sections menu" : "Open sections menu"}
            className="sm:hidden inline-flex items-center gap-1.5 border border-[var(--ink)] px-2.5 py-1 text-sm font-medium text-[var(--ink)]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Sections</span>
          </button>
        </div>

        <div className="sm:col-span-6 flex items-center gap-2 text-[var(--ink-muted)] sm:border-x sm:border-[var(--rule)] sm:px-4">
          <Sun className="h-4 w-4 shrink-0 text-[var(--vermilion)]" aria-hidden="true" />
          <span className="font-sans text-[14.5px] text-[var(--ink)] leading-snug">
            {EDITION_INFO.weather}
          </span>
        </div>

        <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-2.5">
          <span className="text-[var(--ink-muted)] truncate">{EDITION_INFO.price}</span>
          <button
            type="button"
            onClick={cyclePaper}
            title="Switch paper stock (Newsprint / White / Evening)"
            className="shrink-0 border border-[var(--rule)] bg-[var(--ink-wash)] px-3 py-1 text-[14px] text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer transition-colors"
          >
            Paper: <span className="font-semibold">{paper}</span>
          </button>
        </div>
      </div>

      {/* Primary Section Navigation */}
      <nav aria-label="Primary" className="border-b-2 border-[var(--ink)]">
        {/* Desktop & Tablet Horizontal Row */}
        <ul className="hidden sm:flex flex-wrap items-center justify-center gap-x-1 md:gap-x-3 py-1 font-mono-meta text-[15px] lg:text-[16px] font-bold uppercase tracking-wider">
          {SECTION_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="nav-link relative inline-block px-2.5 py-2.5 text-[var(--ink)] hover:text-[var(--vermilion)] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Collapsible Sections */}
        {mobileMenuOpen && (
          <ul
            id="mobile-sections-nav"
            className="sm:hidden grid grid-cols-2 gap-1 py-2.5 font-mono-meta text-base font-bold uppercase tracking-wider"
          >
            {SECTION_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className="nav-link relative block px-2 py-1.5 text-[var(--ink)] hover:bg-[var(--ink-wash)]"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/corrections"
                className="block px-2 py-1.5 text-[var(--ink)] hover:bg-[var(--ink-wash)]"
              >
                Corrections
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="block px-2 py-1.5 text-[var(--ink)] hover:bg-[var(--ink-wash)]"
              >
                Staff &amp; Standards
              </Link>
            </li>
          </ul>
        )}
      </nav>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
