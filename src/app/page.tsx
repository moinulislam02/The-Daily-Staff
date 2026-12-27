import { Suspense } from "react";
import type { Metadata } from "next";
import { TheWireBar } from "@/components/home/TheWireBar";
import { LeadBand } from "@/components/home/LeadBand";
import { BelowTheFoldGrid } from "@/components/home/BelowTheFoldGrid";
import { TodaysEditionBand } from "@/components/home/TodaysEditionBand";
import { MoreStoriesGrid } from "@/components/home/MoreStoriesGrid";
import { BriefsAndHistoryBand } from "@/components/home/BriefsAndHistoryBand";
import { BackPageBand } from "@/components/home/BackPageBand";
import { JsonLd } from "@/components/JsonLd";
import { getArticlesByRole } from "@/lib/articles";
import { getLiveAllArticles } from "@/lib/articles-service";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

async function FrontPageEdition() {
  const all = await getLiveAllArticles();
  const lead = getArticlesByRole("hero-lead", 1)[0] ?? all[0];
  const seconds = getArticlesByRole("hero-sublead", 3);

  const usedSlugs = new Set([lead.slug, ...seconds.map((s) => s.slug)]);
  const remaining = all.filter((a) => !usedSlugs.has(a.slug));

  const subStories = remaining.slice(0, 2);
  const belowTheFold = remaining.slice(2, 10);
  const moreStories = remaining.slice(10, 18);
  const lateBriefs = remaining.slice(18, 22);

  return (
    <div>
      {/* 1. Stop Press Wire Bar */}
      <TheWireBar />

      {/* 2. Lead Story + 2 Sub-Leads (4 cols) + Visual Seconds (2 cols) */}
      <LeadBand lead={lead} subStories={subStories} seconds={seconds} />

      {/* 3. Below the Fold 8 Visual Feature Stories (1->2->3->4 col grid) */}
      <BelowTheFoldGrid stories={belowTheFold} />

      {/* 4. Today's Edition: In Focus Photographs (4 cols) + The Day in Numbers (2 cols) */}
      <TodaysEditionBand />

      {/* 5. Visual Feature Cards (4x2 photo grid) */}
      <MoreStoriesGrid stories={moreStories} />

      {/* 6. Visual Late Briefs + Regional Lookup (4 cols) & On This Day in Dhaka (2 cols) */}
      <BriefsAndHistoryBand briefs={lateBriefs} />

      {/* 7. Back Page: Classifieds (4 cols) & Corrections (2 cols) */}
      <BackPageBand />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={[buildOrganizationJsonLd(), buildWebSiteJsonLd()]} />
      <Suspense
        fallback={
          <div className="py-8 animate-pulse space-y-6">
            <div className="h-10 w-full bg-[var(--ink-wash)]" />
            <div className="h-96 w-full bg-[var(--ink-wash)]" />
          </div>
        }
      >
        <FrontPageEdition />
      </Suspense>
    </>
  );
}
