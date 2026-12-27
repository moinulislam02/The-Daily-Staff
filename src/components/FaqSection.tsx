import React from "react";
import { JsonLd } from "@/components/JsonLd";
import { buildFaqJsonLd, type FaqItem } from "@/lib/seo";

interface FaqSectionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
  includeSchema?: boolean;
  lang?: "en" | "bn";
}

/**
 * Reusable FAQ component (Checklist G1, G2, G4, G8, B14).
 * Renders question headings followed directly by answers in initial SSR HTML
 * so search engines and AI systems can read every answer without JS interaction.
 */
export function FaqSection({
  items,
  heading = "Frequently Asked Questions",
  eyebrow = "Reader Guide",
  includeSchema = true,
  lang = "en",
}: FaqSectionProps) {
  const validItems = items.filter(
    (item) => item.question.trim() && item.answer.trim()
  );
  if (validItems.length === 0) return null;

  return (
    <section
      aria-labelledby="faq-section-heading"
      className="mt-8 border-t-2 border-[var(--ink)] pt-5"
    >
      {includeSchema && <JsonLd data={buildFaqJsonLd(validItems)} />}
      <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
        {eyebrow}
      </p>
      <h2
        id="faq-section-heading"
        className={`mt-1 text-2xl font-bold text-[var(--ink)] ${
          lang === "bn" ? "font-bengali" : "font-editorial"
        }`}
      >
        {heading}
      </h2>
      <div className="mt-4 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {validItems.map((item, idx) => (
          <div key={`${item.question}-${idx}`} className="py-4">
            <h3
              className={`text-lg font-bold leading-snug text-[var(--ink)] ${
                lang === "bn" ? "font-bengali" : "font-editorial"
              }`}
            >
              {item.question}
            </h3>
            <p
              className={`mt-1.5 text-[15.5px] leading-relaxed text-[var(--ink-muted)] ${
                lang === "bn" ? "font-bengali" : "font-sans"
              }`}
            >
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
