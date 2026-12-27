import type { Metadata } from "next";
import Link from "next/link";
import { EDITION_INFO } from "@/data/broadsheet";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { TrackedEmailLink } from "@/components/TrackedEmailLink";
import { TrackedCtaLink } from "@/components/TrackedCtaLink";
import { SITE_NAME, buildOrganizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Staff & Standards",
  description:
    "Newsroom standards, masthead leadership, and editorial ethics of The Daily Staff.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `Staff & Standards | ${SITE_NAME}`,
    description:
      "Newsroom standards, masthead leadership, and editorial ethics of The Daily Staff.",
    url: "/about",
    type: "website",
  },
};

const LEADERSHIP = [
  { role: "Editor & Publisher", name: "Mahfuzur Rahman" },
  { role: "Executive Editor", name: "Laila Hossain" },
  { role: "Head of National & Regional Desks", name: "Ariful Islam" },
  { role: "Business & Markets Editor", name: "Rezaul Karim" },
  { role: "Culture & Spotlight Editor", name: "Farhana Karim" },
  { role: "Chief Photojournalist", name: "Tahmidul Islam" },
];

export default function AboutPage() {
  return (
    <div className="py-6 max-w-4xl">
      <JsonLd data={buildOrganizationJsonLd()} />
      <Breadcrumbs
        className="mb-4"
        items={[
          { name: "Front Page", href: "/" },
          { name: "Staff & Standards" },
        ]}
      />
      <div className="border-b-2 border-[var(--ink)] pb-4">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Editorial Charter
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl text-[var(--ink)]">
          Staff &amp; Standards
        </h1>
        <p className="mt-2 font-sans text-[16.5px] text-[var(--ink-muted)]">
          Accurate, independent English-language journalism since 1991.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="md:col-span-7 space-y-5 font-sans text-[17px] leading-relaxed text-[var(--ink)]">
          <h2 className="font-editorial text-2xl font-bold">Newsroom Principles</h2>
          <p>
            The Daily Staff separates news reporting strictly from opinion columns and letters to the editor. Every figure, tender, and court filing cited in our dispatches is verified directly by our Dhaka and district desks prior to press.
          </p>
          <p>
            When we make a factual error, we publish a prompt clarification in print and online on our{" "}
            <Link href="/corrections" className="text-[var(--cobalt)] hover:underline">
              Corrections ledger
            </Link>
            .
          </p>

          <div className="border border-[var(--ink)] bg-[var(--ink-wash)] p-5 text-sm space-y-1.5">
            <p className="font-mono-meta text-[11px] uppercase tracking-wider text-[var(--vermilion)] font-semibold">
              Newsroom Desk
            </p>
            <p>
              Letters &amp; Tips:{" "}
              <TrackedEmailLink
                email={EDITION_INFO.email}
                location="about_page"
                className="font-mono-meta text-xs text-[var(--cobalt)] hover:underline"
              />
            </p>
          </div>
        </div>

        <aside className="md:col-span-5">
          <div className="border border-[var(--ink)] bg-[var(--ink-wash)] p-5">
            <h2 className="border-b border-[var(--ink)] pb-2 font-editorial text-xl font-bold text-[var(--ink)]">
              Masthead
            </h2>
            <ul className="mt-2 divide-y divide-[var(--rule)] text-sm">
              {LEADERSHIP.map((person) => (
                <li key={person.name} className="py-2.5">
                  <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[var(--vermilion)]">
                    {person.role}
                  </p>
                  <p className="mt-0.5 font-editorial font-bold text-[var(--ink)]">
                    {person.name}
                  </p>
                </li>
              ))}
            </ul>
            <TrackedCtaLink
              href="/subscribe"
              label="about_support_home_delivery"
              location="about_sidebar"
              className="mt-4 block w-full bg-[var(--ink)] py-2 text-center font-mono-meta text-xs uppercase tracking-wider text-[var(--paper)]"
            >
              Support Home Delivery
            </TrackedCtaLink>
          </div>
        </aside>
      </div>
    </div>
  );
}
