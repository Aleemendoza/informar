import Link from "next/link";
import { createSupabaseServerClient } from "@informar/supabase";
import { listArticlesByCategorySlug } from "@informar/content";
import { notFound } from "next/navigation";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
}

export default async function CategoryPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let category: Awaited<ReturnType<typeof listArticlesByCategorySlug>>["category"] = null;
  let articles: Awaited<ReturnType<typeof listArticlesByCategorySlug>>["articles"] = [];

  try {
    const supabase = await createSupabaseServerClient();
    const result = await listArticlesByCategorySlug(supabase, slug, 20);
    category = result.category;
    articles = result.articles;
  } catch {
    return (
      <main className="utility-page-shell">
        <div className="container">
          <section className="utility-hero">
            <p className="kicker">Categoria</p>
            <h1>Seccion editorial</h1>
            <p>La categoria no esta disponible en este momento. Volve a la portada o explora alertas activas.</p>
          </section>
        </div>
      </main>
    );
  }

  if (!category) {
    notFound();
  }

  return (
    <main className="utility-page-shell">
      <div className="container">
        <section className="utility-hero">
          <p className="kicker">Categoria</p>
          <h1>{category.name}</h1>
          <p>Lectura curada por tema, con contexto claro y una navegacion pensada para seguir la agenda sin friccion.</p>
        </section>

        <section className="category-story-grid">
          {articles.map((article) => (
            <Link href={`/noticias/${article.slug}`} key={article.id} className="category-story-card">
              {article.coverImageUrl ? (
                <div className="category-story-card__media">
                  <img src={article.coverImageUrl} alt={article.title} className="category-story-card__image" />
                </div>
              ) : null}
              <div className="category-story-card__copy">
                <div className="category-story-card__meta">
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </div>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
              </div>
            </Link>
          ))}

          {!articles.length ? (
            <div className="empty-note">
              Esta seccion se actualiza durante el dia. Mientras tanto podes volver a la <Link href="/">portada</Link> o
              explorar <Link href="/alertas">alertas activas</Link>.
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
