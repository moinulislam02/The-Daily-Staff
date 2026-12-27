import Link from "next/link";
import { Article } from "@/data/articles";
import { getArticlePrintMeta } from "@/lib/articles";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { slugifyAuthor } from "@/lib/seo";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

export function MoreStoriesGrid({ stories }: { stories: Article[] }) {
  return (
    <section
      aria-label="More stories from this edition"
      className="deferred-section py-6 border-b border-[var(--ink)]"
    >
      <div className="mb-4 flex items-center justify-between border-b border-[var(--rule)] pb-2">
        <h2 className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]">
          Inside Today&apos;s Sections
        </h2>
        <Link
          href="/category/news"
          className="font-mono-meta text-[15px] text-[var(--cobalt)] hover:underline"
        >
          All sections &rarr;
        </Link>
      </div>

      {/* Responsive 1 -> 2 -> 3 -> 4 Col Photo Card Grid */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {stories.map((item) => {
          const meta = getArticlePrintMeta(item.slug);
          return (
            <article
              key={item.slug}
              className="group flex flex-col justify-between border-b border-[var(--rule)] pb-4 sm:border-b-0 sm:pb-0"
            >
              <div>
                <Link href={`/en/news/${item.slug}`} className="block">
                  <EditorialPhoto
                    src={item.image}
                    alt={item.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    aspectClass="aspect-[16/10]"
                  />
                </Link>
                <p className="mt-2.5 font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                  <Link href={`/category/${item.category}`} className="hover:underline">
                    {item.kicker || item.category}
                  </Link>
                </p>
                <h3 className="mt-1 font-editorial text-[21px] sm:text-[22px] font-bold leading-[1.2] text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                  <Link href={`/en/news/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="mt-1.5 font-sans text-[15px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                  {item.excerpt}
                </p>
                <p className="mt-2 font-mono-meta text-[12px] text-[var(--ink-muted)]">
                  <Link
                    href={`/author/${slugifyAuthor(item.author.name)}`}
                    className="hover:text-[var(--cobalt)] hover:underline"
                  >
                    {item.author.name}
                  </Link>{" "}
                  · <time dateTime={item.publishedAt}>{dateFormatter.format(new Date(item.publishedAt))}</time>
                </p>
              </div>
              <Link
                href={`/en/news/${item.slug}`}
                className="mt-2 inline-block font-mono-meta text-[13.5px] font-medium text-[var(--cobalt)] hover:underline"
              >
                p. {meta.pageNumber} &rarr;
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
