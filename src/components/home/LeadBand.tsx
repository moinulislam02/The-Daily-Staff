import Link from "next/link";
import { Article } from "@/data/articles";
import { getArticlePrintMeta } from "@/lib/articles";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { slugifyAuthor } from "@/lib/seo";

interface LeadBandProps {
  lead: Article;
  subStories: Article[];
  seconds: Article[];
}

export function LeadBand({ lead, subStories, seconds }: LeadBandProps) {
  if (!lead) return null;
  const leadMeta = getArticlePrintMeta(lead.slug);

  return (
    <section
      aria-label="Front page lead stories"
      className="grid grid-cols-1 gap-7 py-5 border-b-2 border-[var(--ink)] lg:grid-cols-6"
    >
      {/* Left 4 columns: Main Lead Story + 2 Sub-Lead Photo Cards below */}
      <div className="lg:col-span-4 lg:border-r lg:border-[var(--rule)] lg:pr-7 flex flex-col justify-between">
        <article className="group pb-5 border-b border-[var(--rule)]">
          <p className="font-mono-meta text-[14px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
            {lead.kicker || lead.category}
          </p>
          <h1 className="mt-1.5 font-editorial text-4xl sm:text-[48px] lg:text-[58px] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--cobalt)]">
            <Link href={`/en/news/${lead.slug}`}>{lead.title}</Link>
          </h1>
          <p className="mt-2.5 font-sans text-[18px] sm:text-[20px] leading-snug text-[var(--ink-muted)] line-clamp-2">
            {lead.excerpt}
          </p>

          <div className="mt-4">
            <Link href={`/en/news/${lead.slug}`} className="block">
              <EditorialPhoto
                src={lead.image}
                alt={lead.title}
                caption={lead.imageCaption}
                credit={lead.imageCredit}
                sizes="(max-width: 1024px) 100vw, 65vw"
                aspectClass="aspect-[16/9]"
                maxHeightClass="max-h-[520px]"
                priority
              />
            </Link>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono-meta text-[14.5px]">
            <span className="text-[var(--ink-muted)]">
              By{" "}
              <Link
                href={`/author/${slugifyAuthor(lead.author.name)}`}
                className="text-[var(--ink)] hover:text-[var(--cobalt)] hover:underline"
              >
                {lead.author.name}
              </Link>{" "}
              · {lead.author.role}
            </span>
            <Link
              href={`/en/news/${lead.slug}`}
              className="font-semibold text-[var(--cobalt)] hover:underline"
            >
              Continued inside (p. {leadMeta.pageNumber}) &rarr;
            </Link>
          </div>
        </article>

        {/* 2 Visual Sub-Lead Stories */}
        {subStories.length > 0 && (
          <div className="pt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {subStories.map((sub, idx) => {
              const subMeta = getArticlePrintMeta(sub.slug);
              return (
                <article
                  key={sub.slug}
                  className={`group flex flex-col justify-between ${
                    idx === 0 ? "sm:border-r sm:border-[var(--rule)] sm:pr-6" : ""
                  }`}
                >
                  <div>
                    <Link href={`/en/news/${sub.slug}`} className="block">
                      <EditorialPhoto
                        src={sub.image}
                        alt={sub.title}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                        aspectClass="aspect-[16/10]"
                      />
                    </Link>
                    <p className="mt-2.5 font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                      <Link href={`/category/${sub.category}`} className="hover:underline">
                        {sub.kicker || sub.category}
                      </Link>
                    </p>
                    <h2 className="mt-1 font-editorial text-[22px] sm:text-[24px] font-bold leading-[1.18] text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                      <Link href={`/en/news/${sub.slug}`}>{sub.title}</Link>
                    </h2>
                    <p className="mt-1.5 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                      {sub.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/en/news/${sub.slug}`}
                    className="mt-2 inline-block font-mono-meta text-[14px] font-medium text-[var(--cobalt)] hover:underline"
                  >
                    Continued on p. {subMeta.pageNumber} &rarr;
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Right 2 columns: Seconds Column (3 visual photo stories) */}
      <div className="lg:col-span-2 flex flex-col divide-y divide-[var(--rule)]">
        {seconds.map((item, idx) => {
          const meta = getArticlePrintMeta(item.slug);
          return (
            <article
              key={item.slug}
              className={`group ${idx > 0 ? "pt-4" : ""} ${
                idx < seconds.length - 1 ? "pb-4" : ""
              }`}
            >
              <Link href={`/en/news/${item.slug}`} className="block">
                <EditorialPhoto
                  src={item.image}
                  alt={item.title}
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  aspectClass="aspect-[16/9]"
                />
              </Link>
              <p className="mt-2.5 font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                <Link href={`/category/${item.category}`} className="hover:underline">
                  {item.kicker || item.category}
                </Link>
              </p>
              <h2 className="mt-1 font-editorial text-[22px] sm:text-[24px] font-bold leading-[1.18] text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                <Link href={`/en/news/${item.slug}`}>{item.title}</Link>
              </h2>
              <p className="mt-1 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                {item.excerpt}
              </p>
              <Link
                href={`/en/news/${item.slug}`}
                className="mt-2 inline-block font-mono-meta text-[14px] font-medium text-[var(--cobalt)] hover:underline"
              >
                Continued on p. {meta.pageNumber} &rarr;
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
