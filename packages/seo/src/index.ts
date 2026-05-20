export interface NewsSeoInput {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  imageUrl?: string;
}

export function buildCanonicalUrl(siteUrl: string, slug: string) {
  return `${siteUrl.replace(/\/$/, "")}/noticias/${slug}`;
}

export function buildNewsArticleJsonLd(siteUrl: string, article: NewsSeoInput) {
  const url = buildCanonicalUrl(siteUrl, article.slug);

  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    mainEntityOfPage: url,
    url,
    image: article.imageUrl ? [article.imageUrl] : undefined
  };
}

