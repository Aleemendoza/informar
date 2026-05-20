import Link from "next/link";
import { createSupabaseServerClient } from "@informar/supabase";
import { searchPublishedArticles } from "@informar/content";

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  let results: Array<{ id: string; title: string; slug: string; excerpt: string; coverImageUrl?: string }> = [];

  if (q.trim()) {
    try {
      const supabase = await createSupabaseServerClient();
      const data = await searchPublishedArticles(supabase, q, 20);

      results = data.map((item) => ({
        id: String(item.id),
        title: String(item.title),
        slug: String(item.slug),
        excerpt: String(item.excerpt ?? ""),
        coverImageUrl: String(item.coverImageUrl ?? "")
      }));
    } catch {
      results = [];
    }
  }

  return (
    <main className="utility-page-shell">
      <div className="container">
        <section className="utility-hero">
          <p className="kicker">Busqueda</p>
          <h1>Explorar cobertura</h1>
          <p>Busca noticias, temas y secciones con una interfaz rapida, limpia y pensada para movil.</p>
          <form method="get" className="search-form">
            <input name="q" defaultValue={q} placeholder="Buscar noticias, temas o protagonistas" className="search-input" />
          </form>
          {!q.trim() ? (
            <div className="section-links" style={{ marginTop: 18 }}>
              {["ultimo momento", "economia", "turismo", "deportes", "cultura", "politica"].map((term) => (
                <Link href={`/buscar?q=${encodeURIComponent(term)}`} key={term} className="section-link">
                  {term}
                </Link>
              ))}
            </div>
          ) : null}
        </section>

        {!!q.trim() && (
          <section className="story-list-grid">
            {results.map((result) => (
              <Link href={`/noticias/${result.slug}`} key={result.id} className="story-list-card">
                {result.coverImageUrl ? (
                  <img src={result.coverImageUrl} alt={result.title} className="story-list-card__image" />
                ) : null}
                <h2>{result.title}</h2>
                <p>{result.excerpt}</p>
              </Link>
            ))}
            {!results.length ? (
              <p className="empty-note">
                No hubo resultados para "{q}". Proba con otra palabra o volve a la <Link href="/">portada</Link>.
              </p>
            ) : null}
          </section>
        )}
      </div>
    </main>
  );
}
