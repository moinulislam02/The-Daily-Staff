import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { getArticlePrintMeta, getArticlesByCategory } from "@/lib/articles";
import { EditorialPhoto } from "@/components/EditorialPhoto";
import { InFocusGallery } from "@/components/home/InFocusGallery";
import { RegionalFilterBar } from "@/components/home/RegionalFilterBar";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Section Not Found" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(slug);
  const lead = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="py-6">
      {/* Section Head */}
      <div className="border-b-2 border-[var(--ink)] pb-4 mb-6">
        <p className="font-mono-meta text-[11px] uppercase tracking-widest text-[var(--vermilion)]">
          Section Desk · No. 215
        </p>
        <h1 className="mt-1 font-masthead uppercase text-4xl sm:text-5xl tracking-tight text-[var(--ink)]">
          {category.name}
        </h1>
        <p className="mt-1.5 max-w-2xl font-sans text-[16px] text-[var(--ink-muted)]">
          {category.description}
        </p>
      </div>

      {slug === "photos" && (
        <div className="mb-8 border-b border-[var(--ink)] pb-6">
          <InFocusGallery hideHeading />
        </div>
      )}

      {(slug === "bangladesh" || slug === "news") && (
        <div className="mb-6">
          <RegionalFilterBar />
        </div>
      )}

      {/* Section Lead */}
      {lead && (
        <article className="group grid grid-cols-1 gap-7 border-b border-[var(--ink)] pb-6 mb-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Link href={`/article/${lead.slug}`} className="block">
              <EditorialPhoto
                src={lead.image}
                alt={lead.title}
                caption={lead.imageCaption}
                credit={lead.imageCredit}
                sizes="(max-width: 1024px) 100vw, 58vw"
                aspectClass="aspect-[16/10]"
                maxHeightClass="max-h-[480px]"
                priority
              />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <p className="font-mono-meta text-[12.5px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
              {lead.kicker || category.name}
            </p>
            <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-bold leading-tight text-[var(--ink)] group-hover:text-[var(--cobalt)]">
              <Link href={`/article/${lead.slug}`}>{lead.title}</Link>
            </h2>
            <p className="mt-2 font-sans text-[17px] leading-snug text-[var(--ink-muted)]">
              {lead.excerpt}
            </p>
            <p className="mt-2.5 font-sans text-[16px] leading-relaxed text-[var(--ink)] line-clamp-3">
              {lead.content[0]}
            </p>
            <Link
              href={`/article/${lead.slug}`}
              className="mt-3 inline-block font-mono-meta text-[13px] text-[var(--cobalt)] hover:underline"
            >
              Continued on p. {getArticlePrintMeta(lead.slug).pageNumber} &rarr;
            </Link>
          </div>
        </article>
      )}

      {/* Section Stories Grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rest.map((item) => {
            const meta = getArticlePrintMeta(item.slug);
            return (
              <article
                key={item.slug}
                className="group flex flex-col justify-between border-b border-[var(--rule)] pb-5 sm:border-b-0 sm:pb-0"
              >
                <div>
                  <Link href={`/article/${item.slug}`} className="block">
                    <EditorialPhoto
                      src={item.image}
                      alt={item.title}
                      caption={item.imageCaption}
                      credit={item.imageCredit}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      aspectClass="aspect-[16/10]"
                    />
                  </Link>
                  <p className="mt-3 font-mono-meta text-[13px] font-semibold uppercase tracking-widest text-[var(--vermilion)]">
                    {item.kicker || category.name}
                  </p>
                  <h3 className="mt-1 font-editorial text-[22px] font-bold leading-snug text-[var(--ink)] group-hover:text-[var(--cobalt)] line-clamp-2">
                    <Link href={`/article/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="mt-1.5 font-sans text-[15.5px] leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>
                <Link
                  href={`/article/${item.slug}`}
                  className="mt-2.5 inline-block font-mono-meta text-[14px] text-[var(--cobalt)] hover:underline"
                >
                  Continued on p. {meta.pageNumber} &rarr;
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
