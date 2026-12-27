import type { Metadata } from "next";
import Link from "next/link";
import { CORRECTIONS, EDITION_INFO } from "@/data/broadsheet";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedEmailLink } from "@/components/TrackedEmailLink";
import { SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Corrections & Clarifications",
  description:
    "Published corrections and editorial clarifications for The Daily Staff.",
  alternates: {
    canonical: "/corrections",
  },
  openGraph: {
    title: `Corrections & Clarifications | ${SITE_NAME}`,
    description:
      "Published corrections and editorial clarifications for The Daily Staff.",
    url: "/corrections",
    type: "website",
  },
};

export default function CorrectionsPage() {
  return (
    <div className="py-6 max-w-3xl">
      <Breadcrumbs
        className="mb-4"
        items={[
          { name: "Front Page", href: "/" },
          { name: "Corrections" },
        ]}
      />
      <div className="border-b-2 border-[var(--ink)] pb-4">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Editorial Record
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl text-[var(--ink)]">
          Corrections
        </h1>
        <p className="mt-2 font-sans text-[16px] text-[var(--ink-muted)]">
          When we get a name, figure, or caption wrong, we correct it promptly here and in the archived report.
        </p>
      </div>

      <ul className="divide-y divide-[var(--rule)]">
        {CORRECTIONS.map((item) => (
          <li key={item.id} className="py-5">
            <div className="flex items-center gap-3 font-mono-meta text-[12.5px] text-[var(--ink-muted)]">
              <span className="uppercase text-[var(--vermilion)] font-semibold">
                {item.section}
              </span>
              <span aria-hidden="true">·</span>
              <span>{item.date}</span>
            </div>
            <p className="mt-1.5 font-editorial text-xl font-bold text-[var(--ink)]">
              {item.summary}
            </p>
            <p className="mt-1 font-sans text-[16px] leading-relaxed text-[var(--ink-muted)]">
              {item.detail}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-6 border border-[var(--ink)] bg-[var(--ink-wash)] p-4 font-sans text-[15px] text-[var(--ink)]">
        Spot an error in print or online? Write to{" "}
        <TrackedEmailLink
          email={EDITION_INFO.email}
          location="corrections_page"
          className="font-mono-meta text-xs text-[var(--cobalt)] hover:underline"
        />{" "}
        or visit{" "}
        <Link href="/about" className="text-[var(--cobalt)] hover:underline">
          Staff &amp; standards
        </Link>
        .
      </div>
    </div>
  );
}
