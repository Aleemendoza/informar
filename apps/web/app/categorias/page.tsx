import Link from "next/link";
import { createSupabaseServerClient } from "@informar/supabase";
import { listPublicCategories } from "@informar/content";

export default async function CategoriesIndexPage() {
  let categories: Array<{ id: string; name: string; slug: string }> = [];

  try {
    const supabase = await createSupabaseServerClient();
    const data = await listPublicCategories(supabase);
    categories = data.map((item) => ({
      id: String(item.id),
      name: String(item.name),
      slug: String(item.slug)
    }));
  } catch {
    categories = [];
  }

  return (
    <main className="utility-page-shell">
      <div className="container page-flow">
        <section className="utility-hero">
          <p className="kicker">Secciones</p>
          <h1>Entrar por tema</h1>
          <p>Una vista simple para navegar la cobertura del diario por categoria editorial.</p>
        </section>

        <section className="feature-grid">
          {categories.map((item) => (
            <Link key={item.id} href={`/categorias/${item.slug}`} className="feature-card">
              <span className="feature-card__label">Categoria</span>
              <h3>{item.name}</h3>
              <p>Seguir las historias publicadas en esta seccion.</p>
            </Link>
          ))}
          {!categories.length ? <div className="empty-note">Las secciones estaran disponibles cuando la base editorial este activa.</div> : null}
        </section>
      </div>
    </main>
  );
}
