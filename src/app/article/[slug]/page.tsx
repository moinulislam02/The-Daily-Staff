import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllArticles,
  getArticleBySlug,
  getArticlePrintMeta,
  getArticlesByCategory,
  getLatestArticles,
} from "@/lib/articles";
import { getCategoryBySlug } from "@/data/categories";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { ArticleReader } from "@/components/ArticleReader";

export async function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Story Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const category = getCategoryBySlug(article.category);
  const printMeta = getArticlePrintMeta(article.slug);

  const sameSection = getArticlesByCategory(article.category)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 4);
  const alsoInEdition = getLatestArticles(12)
    .filter((a) => a.slug !== article.slug && a.category !== article.category)
    .slice(0, 4);

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(article.publishedAt));

  return (
    <div className="py-6">
      {/* Story Head Block */}
      <article>
        <div className="border-b border-[var(--rule)] pb-5">
          <div className="flex flex-wrap items-center gap-2 font-mono-meta text-[12.5px] text-[var(--ink-muted)]">
            <Link
              href={`/category/${article.category}`}
              className="uppercase tracking-wider text-[var(--ink)] hover:text-[var(--vermilion)]"
            >
              {category?.name ?? article.category}
            </Link>
            <span aria-hidden="true">·</span>
            <span>p. {printMeta.pageNumber}</span>
            {article.division && (
              <>
                <span aria-hidden="true">·</span>
                <Link
                  href={`/regional?division=${encodeURIComponent(article.division)}`}
                  className="text-[var(--cobalt)] hover:underline"
                >
                  {article.district ? `${article.district}, ${article.division}` : article.division}
                </Link>
              </>
            )}
          </div>

          <p className="mt-3 font-mono-meta text-[12.5px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
            {article.kicker || category?.name || article.category}
          </p>
          <h1 className="mt-1.5 max-w-4xl font-editorial text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.02em] text-[var(--ink)]">
            {article.title}
          </h1>
          <p className="mt-3 max-w-3xl font-sans text-[19px] sm:text-[21px] leading-snug text-[var(--ink-muted)]">
            {article.excerpt}
          </p>

          <div className="mt-5">
            <EditorialPhoto
              src={article.image}
              alt={article.title}
              caption={article.imageCaption}
              credit={article.imageCredit}
              width={1160}
              height={640}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>
        </div>

        {/* Story Grid: Left Particulars + Main Body */}
        <ArticleReader
          article={article}
          pageNumber={printMeta.pageNumber}
          columnInches={printMeta.columnInches}
          redPencilNote={printMeta.redPencilNote}
          formattedDate={formattedDate}
          categoryName={category?.name ?? article.category}
        />
      </article>

      {/* More in Section */}
      {sameSection.length > 0 && (
        <section aria-labelledby="more-section-heading" className="mt-10 border-t-2 border-[var(--ink)] pt-5">
          <h2 id="more-section-heading" className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]">
            More in {category?.name ?? article.category}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sameSection.map((item) => {
              const m = getArticlePrintMeta(item.slug);
              return (
                <article key={item.slug} className="group border-b border-[var(--rule)] pb-4 sm:border-b-0 sm:pb-0">
                  <p className="font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                    {item.kicker || item.category}
                  </p>
                  <h3 className="mt-1 font-editorial text-[22px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                    <Link href={`/article/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="mt-1.5 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/article/${item.slug}`}
                    className="mt-2 inline-block font-mono-meta text-[14px] text-[var(--cobalt)] hover:underline"
                  >
                    Continued on p. {m.pageNumber} &rarr;
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Also in this Edition */}
      {alsoInEdition.length > 0 && (
        <section aria-labelledby="also-edition-heading" className="mt-8 border-t border-[var(--ink)] pt-5">
          <h2 id="also-edition-heading" className="font-mono-meta text-[15px] font-semibold uppercase tracking-widest text-[var(--ink)]">
            Also in this Edition
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {alsoInEdition.map((item) => {
              const m = getArticlePrintMeta(item.slug);
              return (
                <article key={item.slug} className="group">
                  <p className="font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                    {item.kicker || item.category}
                  </p>
                  <h3 className="mt-1 font-editorial text-[20px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)]">
                    <Link href={`/article/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <Link
                    href={`/article/${item.slug}`}
                    className="mt-1.5 inline-block font-mono-meta text-[13.5px] text-[var(--cobalt)] hover:underline"
                  >
                    Continued on p. {m.pageNumber} &rarr;
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
