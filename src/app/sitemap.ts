import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/data/categories";
import { getLiveAllArticles } from "@/lib/articles-service";
import { absoluteUrl, getSiteUrl, slugifyAuthor } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const articles = await getLiveAllArticles();
  const indexableArticles = articles.filter((a) => !a.noindex);

  const latestArticleDate = indexableArticles.reduce<Date | undefined>(
    (latest, article) => {
      const candidate = new Date(article.updatedAt || article.publishedAt);
      if (Number.isNaN(candidate.getTime())) return latest;
      if (!latest || candidate > latest) return candidate;
      return latest;
    },
    undefined
  );

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: latestArticleDate,
      changeFrequency: "hourly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/corrections`,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/subscribe`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/regional`,
      lastModified: latestArticleDate,
      changeFrequency: "daily",
      priority: 0.8,
    },
  ];

  // Only include canonical category slugs that have content
  const populatedCategories = new Set(indexableArticles.map((a) => a.category));
  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.filter(
    (cat) =>
      cat.slug === "news" ||
      cat.slug === "photos" ||
      populatedCategories.has(cat.slug)
  ).map((cat) => ({
    url: `${siteUrl}/category/${cat.slug}`,
    lastModified: latestArticleDate,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  // Canonical article URLs (excluding noindexed stories)
  const articleEntries: MetadataRoute.Sitemap = indexableArticles.map(
    (article) => {
      const enUrl = `${siteUrl}/en/news/${article.slug}`;
      const bnUrl = `${siteUrl}/bn/news/${article.slug}`;
      const canonicalUrl = article.canonicalUrl
        ? absoluteUrl(article.canonicalUrl)
        : enUrl;
      const lastMod = new Date(article.updatedAt || article.publishedAt);

      return {
        url: canonicalUrl,
        lastModified: Number.isNaN(lastMod.getTime()) ? undefined : lastMod,
        changeFrequency: "weekly",
        priority: 0.9,
        ...(article.image ? { images: [absoluteUrl(article.image)] } : {}),
        alternates: {
          languages: {
            en: enUrl,
            ...(article.hasBangla ? { bn: bnUrl } : {}),
          },
        },
      };
    }
  );

  // Author archive pages for every published contributor
  const authorSlugs = new Set<string>();
  const authorEntries: MetadataRoute.Sitemap = [];
  for (const article of indexableArticles) {
    const slug = slugifyAuthor(article.author.name);
    if (!authorSlugs.has(slug)) {
      authorSlugs.add(slug);
      authorEntries.push({
        url: `${siteUrl}/author/${slug}`,
        changeFrequency: "weekly",
        priority: 0.5,
      });
    }
  }

  return [
    ...staticEntries,
    ...categoryEntries,
    ...articleEntries,
    ...authorEntries,
  ];
}
