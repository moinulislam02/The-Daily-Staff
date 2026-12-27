import { EDITION_INFO } from "@/data/broadsheet";

export const SITE_NAME = "The Daily Staff";
export const SITE_TAGLINE = "Dhaka's Independent Broadsheet";
export const SITE_DESCRIPTION =
  "The Daily Staff: Independent English and Bangla journalism covering Dhaka, Bangladesh, business, sports, culture, and world affairs since 1991.";
export const SITE_EMAIL = EDITION_INFO.email;
export const DEFAULT_OG_IMAGE = "/images/news/parliament-dhaka.jpg";

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  return "https://thedailystaff.com";
}

export function absoluteUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return getSiteUrl();
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export function slugifyAuthor(name: string): string {
  const cleaned = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "staff-reporter";
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": ["NewsMediaOrganization", "Organization"],
    "@id": `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: siteUrl,
    email: SITE_EMAIL,
    foundingDate: "1991",
    description: SITE_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(DEFAULT_OG_IMAGE),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "editorial",
        email: SITE_EMAIL,
        availableLanguage: ["English", "Bengali"],
      },
    ],
  };
}

export function buildWebSiteJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    inLanguage: ["en", "bn"],
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  href?: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

export interface ArticleJsonLdInput {
  headline: string;
  description: string;
  url: string;
  images: string[];
  datePublished: string;
  dateModified?: string;
  authorName: string;
  authorRole?: string;
  section: string;
  keywords?: string[];
  lang: "en" | "bn";
}

export function buildArticleJsonLd(input: ArticleJsonLdInput) {
  const siteUrl = getSiteUrl();
  const authorSlug = slugifyAuthor(input.authorName);

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: input.headline,
    description: input.description,
    image: input.images.map(absoluteUrl),
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    inLanguage: input.lang === "bn" ? "bn-BD" : "en",
    articleSection: input.section,
    ...(input.keywords && input.keywords.length > 0
      ? { keywords: input.keywords.join(", ") }
      : {}),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(input.url),
    },
    author: {
      "@type": "Person",
      name: input.authorName,
      ...(input.authorRole ? { jobTitle: input.authorRole } : {}),
      url: absoluteUrl(`/author/${authorSlug}`),
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_NAME,
      url: siteUrl,
      email: SITE_EMAIL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(DEFAULT_OG_IMAGE),
      },
    },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildAuthorJsonLd(input: {
  name: string;
  role: string;
  bio?: string;
  slug: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: input.name,
    jobTitle: input.role,
    ...(input.bio ? { description: input.bio } : {}),
    url: absoluteUrl(`/author/${input.slug}`),
    worksFor: {
      "@type": "NewsMediaOrganization",
      "@id": `${siteUrl}/#organization`,
      name: SITE_NAME,
      url: siteUrl,
    },
  };
}
