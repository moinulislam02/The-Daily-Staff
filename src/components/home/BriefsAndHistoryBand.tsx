import Link from "next/link";
import Image from "next/image";
import { Article } from "@/data/articles";
import { ON_THIS_DAY } from "@/data/broadsheet";
import { getArticlePrintMeta } from "@/lib/articles";
import { RegionalFilterBar } from "@/components/home/RegionalFilterBar";

export function BriefsAndHistoryBand({ briefs }: { briefs: Article[] }) {
  return (
    <section
      aria-label="Late briefs, regional search, and archival history"
      className="deferred-section grid grid-cols-1 gap-7 py-6 border-b border-[var(--ink)] lg:grid-cols-6"
    >
      {/* Left 4 cols: Visual Late Briefs + News From Your Area */}
      <div className="lg:col-span-4 flex flex-col justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center justify-between border-b border-[var(--rule)] pb-2">
            <h2 className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]">
              Late Briefs &amp; Foreign Dispatches
            </h2>
            <Link
              href="/category/world"
              className="font-mono-meta text-[15px] text-[var(--cobalt)] hover:underline"
            >
              World desk &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {briefs.map((item) => {
              const meta = getArticlePrintMeta(item.slug);
              return (
                <article
                  key={item.slug}
                  className="group flex items-start gap-3.5 border-b border-[var(--rule)] pb-3.5"
                >
                  <Link
                    href={`/article/${item.slug}`}
                    className="newsprint-photo-frame shrink-0 overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      width={128}
                      height={88}
                      quality={75}
                      sizes="128px"
                      className="newsprint-photo h-[88px] w-32 object-cover object-[center_22%] transition-transform duration-300 group-hover:scale-105"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                      {item.kicker || item.category}
                    </p>
                    <h3 className="mt-0.5 font-editorial text-[19.5px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                      <Link href={`/article/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <Link
                      href={`/article/${item.slug}`}
                      className="mt-1 inline-block font-mono-meta text-[13.5px] text-[var(--cobalt)] hover:underline"
                    >
                      p. {meta.pageNumber} &rarr;
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <RegionalFilterBar />
      </div>

      {/* Right 2 cols: On This Day in Dhaka */}
      <aside className="lg:col-span-2 border border-[var(--ink)] bg-[var(--ink-wash)] p-5">
        <div className="border-b-2 border-[var(--ink)] pb-2">
          <h2 className="font-editorial text-[26px] font-bold text-[var(--ink)]">
            On this day in Dhaka
          </h2>
        </div>

        <ul className="mt-3.5 space-y-4">
          {ON_THIS_DAY.map((entry) => (
            <li key={entry.year} className="font-sans text-[15.5px] leading-relaxed text-[var(--ink)]">
              <strong className="font-mono-meta text-[14.5px] font-semibold text-[var(--vermilion)] mr-1.5">
                {entry.year}.
              </strong>
              <span>{entry.text}</span>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
