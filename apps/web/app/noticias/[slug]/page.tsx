import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticleBySlug, getRelatedPublishedArticles } from "@informar/content";
import type { PublicArticleLink } from "@informar/content";
import { buildCanonicalUrl, buildNewsArticleJsonLd } from "@informar/seo";
import { createSupabaseServerClient } from "@informar/supabase";
import { ShareButton } from "../../_components/share-button";

async function loadArticle(slug: string) {
  try {
    const supabase = await createSupabaseServerClient();
    return await getPublishedArticleBySlug(supabase, slug);
  } catch {
    return null;
  }
}

async function loadRelatedStories(categorySlug: string, slug: string) {
  try {
    const supabase = await createSupabaseServerClient();
    return await getRelatedPublishedArticles(supabase, slug, categorySlug, 3);
  } catch {
    return [];
  }
}

function buildKeyPoints(paragraphs: string[]) {
  return paragraphs
    .slice(0, 3)
    .map((paragraph) => paragraph.split(".")[0]?.trim())
    .filter(Boolean);
}

function decodeHtmlEntities(value: string) {
  return value
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function extractParagraphs(content: string, fallback: string) {
  const source = (content || fallback || "").trim();
  if (!source) {
    return [];
  }

  const plainText = decodeHtmlEntities(
    source
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<(h1|h2|h3|h4|h5|h6|p|div|section|article|blockquote)[^>]*>/gi, "\n")
      .replace(/<\/(h1|h2|h3|h4|h5|h6|p|div|section|article|blockquote)>/gi, "\n")
      .replace(/<li[^>]*>/gi, "\n- ")
      .replace(/<\/li>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
  );

  const paragraphs = plainText
    .split(/\n+/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  return paragraphs.length ? paragraphs : [fallback];
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(value));
}

function slugifyCategory(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticle(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: {
      canonical: buildCanonicalUrl(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000", article.slug)
    },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDescription,
      images: article.coverImageUrl ? [article.coverImageUrl] : []
    }
  };
}

export default async function ArticlePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await loadArticle(slug);

  if (!article) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const jsonLd = buildNewsArticleJsonLd(siteUrl, {
    title: article.title,
    description: article.seoDescription,
    slug: article.slug,
    publishedAt: article.publishedAt,
    updatedAt: article.updatedAt,
    imageUrl: article.coverImageUrl
  });

  const paragraphs = extractParagraphs(article.contentText, article.excerpt);
  const keyPoints = buildKeyPoints(paragraphs.length ? paragraphs : [article.excerpt]);
  const categorySlug = slugifyCategory(article.category);
  const relatedStories = await loadRelatedStories(categorySlug, article.slug);
  const readingTime = Math.max(
    1,
    Math.ceil((paragraphs.join(" ").split(/\s+/).filter(Boolean).length || article.excerpt.split(/\s+/).length) / 220)
  );
  const articleUrl = `${siteUrl}/noticias/${article.slug}`;

  return (
    <main className="article-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container page-flow">
        <section className="article-hero">
          <div className="article-hero__meta">
            <span className="meta-chip">{formatDate(article.publishedAt || article.updatedAt)}</span>
            <span className="meta-chip">{readingTime} min de lectura</span>
            {article.municipality ? <span className="meta-chip">{article.municipality}</span> : null}
          </div>

          <h1 className="article-title">{article.title}</h1>
          <p className="article-subtitle">{article.excerpt}</p>

          <div className="article-actions">
            <Link href="/" className="article-link">
              Volver a portada
            </Link>
            <Link href={`/categorias/${categorySlug}`} className="article-link article-link--accent">
              Ver mas notas
            </Link>
            <ShareButton
              title={article.title}
              text={article.excerpt}
              url={articleUrl}
              className="article-link article-link--share"
            />
          </div>
        </section>

        {article.coverImageUrl ? (
          <div className="article-media">
            <img src={article.coverImageUrl} alt={article.title} className="article-media__image" />
          </div>
        ) : null}

        <section className="article-layout">
          <article className="article-body-card">
            {paragraphs.length ? (
              paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
            ) : (
              <>
                <p>{article.excerpt}</p>
                <p>Esta cobertura se encuentra en actualizacion y seguira incorporando contexto durante el dia.</p>
              </>
            )}
          </article>

          <aside className="article-sidebar">
            <div className="article-sidecard article-sidecard--accent">
              <p className="kicker kicker--light">Resumen</p>
              <h3>Leer en 20 segundos</h3>
              <p className="article-summary">
                {article.aiSummary || article.excerpt || "La cobertura reune lo central del caso en un formato rapido y claro."}
              </p>
            </div>

            <div className="article-sidecard">
              <p className="kicker">Claves</p>
              <h3>Que paso</h3>
              <div className="article-context-list">
                {keyPoints.map((point) => (
                  <span key={point} className="empty-note">
                    {point}
                  </span>
                ))}
              </div>
            </div>

            <div className="article-sidecard">
              <p className="kicker">Contexto</p>
              <h3>Seguir la historia</h3>
              <div className="article-context-list">
                <Link href="/alertas">Alertas activas</Link>
                <Link href={`/categorias/${categorySlug}`}>Ver mas notas</Link>
                <Link href="/buscar">Explorar temas relacionados</Link>
              </div>
            </div>
          </aside>
        </section>

        <SectionRelated relatedStories={relatedStories} category={article.category} categorySlug={categorySlug} />
      </div>
    </main>
  );
}

function SectionRelated({
  relatedStories,
  category,
  categorySlug
}: {
  relatedStories: PublicArticleLink[];
  category: string;
  categorySlug: string;
}) {
  const items =
    relatedStories.length > 0
      ? relatedStories
      : [
          {
            id: "related-1",
            title: `Mas lectura de ${category}`,
            slug: "",
            excerpt: "Navegacion editorial curada para seguir el tema sin perder contexto.",
            category,
            publishedAt: "",
            coverImageUrl: ""
          },
          {
            id: "related-2",
            title: "Ultimas historias destacadas",
            slug: "",
            excerpt: "Acceso rapido a la agenda que esta marcando la jornada.",
            category: "Portada",
            publishedAt: "",
            coverImageUrl: ""
          },
          {
            id: "related-3",
            title: "Alertas y seguimiento continuo",
            slug: "",
            excerpt: "Una entrada directa para cobertura de servicio y actualizacion permanente.",
            category: "Alertas",
            publishedAt: "",
            coverImageUrl: ""
          }
        ];

  return (
    <section className="article-sidecard">
      <p className="kicker">Relacionadas</p>
      <h3>Segui leyendo</h3>
      <div className="related-grid">
        {items.map((story) => {
          const href =
            story.slug !== ""
              ? `/noticias/${story.slug}`
              : story.category === "Alertas"
                ? "/alertas"
                : story.category === "Portada"
                  ? "/"
                  : `/categorias/${categorySlug}`;

          return (
            <Link href={href} key={story.id} className="story-list-card">
              <h2>{story.title}</h2>
              <p>{story.excerpt}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
