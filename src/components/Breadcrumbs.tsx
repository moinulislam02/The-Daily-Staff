import React from "react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbJsonLd, type BreadcrumbItem } from "@/lib/seo";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  if (items.length === 0) return null;

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      <nav
        aria-label="Breadcrumb"
        className={`font-mono-meta text-[12px] text-[var(--ink-muted)] ${className}`}
      >
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.name}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && <span aria-hidden="true">/</span>}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="uppercase tracking-wider text-[var(--ink)] hover:text-[var(--vermilion)] hover:underline"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className="uppercase tracking-wider text-[var(--ink-muted)] line-clamp-1"
                  >
                    {item.name}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
