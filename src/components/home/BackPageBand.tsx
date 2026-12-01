import Link from "next/link";
import { CLASSIFIEDS, CORRECTIONS } from "@/data/broadsheet";

export function BackPageBand() {
  return (
    <section
      aria-label="Classifieds and corrections"
      className="deferred-section grid grid-cols-1 gap-7 py-6 lg:grid-cols-6"
    >
      {/* Left 4 cols: Classifieds */}
      <div className="lg:col-span-4 lg:border-r lg:border-[var(--rule)] lg:pr-7">
        <div className="mb-3 border-b border-[var(--ink)] pb-1.5">
          <h2 className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]">
            Classifieds
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
          {CLASSIFIEDS.map((ad) => (
            <p
              key={ad.lead}
              className="font-sans text-[15.5px] leading-relaxed text-[var(--ink)]"
            >
              <strong className="font-mono-meta text-[13.5px] font-semibold tracking-wider text-[var(--ink)] mr-1.5">
                {ad.lead}
              </strong>
              {ad.body}
            </p>
          ))}
        </div>
      </div>

      {/* Right 2 cols: Corrections */}
      <div className="lg:col-span-2 flex flex-col justify-between">
        <div>
          <div className="mb-3 border-b border-[var(--ink)] pb-1.5">
            <h2 className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]">
              Corrections
            </h2>
          </div>
          <p className="font-sans text-[15.5px] leading-relaxed text-[var(--ink)]">
            {CORRECTIONS[0].summary}
          </p>
        </div>

        <Link
          href="/corrections"
          className="mt-4 inline-block font-mono-meta text-[14.5px] font-medium text-[var(--cobalt)] hover:underline"
        >
          All corrections &rarr;
        </Link>
      </div>
    </section>
  );
}
