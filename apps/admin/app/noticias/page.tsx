import Link from "next/link";
import { AdminFrame } from "../_components/admin-frame";
import { publishArticleAction } from "../actions";
import { requireAdminSession } from "../../lib/auth";
import { listAdminArticlesDetailed } from "../../lib/data";

export default async function AdminArticlesPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const query = await searchParams;
  const { supabase, user, roles } = await requireAdminSession();
  const articles = await listAdminArticlesDetailed(supabase);

  return (
    <AdminFrame
      active="noticias"
      title="Noticias"
      description="Listado editorial con estados, enlaces publicos y acciones para cerrar el flujo de publicacion."
      userEmail={user.email}
      roles={roles}
    >
      {query.error ? <div className="admin-message admin-message--error">{query.error}</div> : null}
      {query.success ? <div className="admin-message">{query.success}</div> : null}

      <div className="admin-actions" style={{ marginTop: 24 }}>
        <Link href="/noticias/nueva" className="admin-button admin-button--primary">
          Crear nueva nota
        </Link>
      </div>

      <section className="admin-panel" style={{ marginTop: 20 }}>
        <div className="admin-panel__body">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Titulo</th>
                <th>Categoria</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((article) => (
                <tr key={article.id}>
                  <td>
                    <strong>{article.title}</strong>
                    <div className="admin-list__meta" style={{ marginTop: 8 }}>
                      {article.isFeatured ? <span className="admin-badge">destacada</span> : null}
                      {article.isBreaking ? <span className="admin-badge">urgente</span> : null}
                    </div>
                  </td>
                  <td>{article.categoryName}</td>
                  <td>
                    <span
                      className={
                        article.status === "published" ? "admin-badge admin-badge--published" : "admin-badge admin-badge--draft"
                      }
                    >
                      {article.status}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions">
                      <a
                        href={`${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/noticias/${article.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="admin-button admin-button--secondary"
                      >
                        Ver publica
                      </a>
                      {article.status !== "published" ? (
                        <form action={publishArticleAction}>
                          <input type="hidden" name="id" value={article.id} />
                          <input type="hidden" name="slug" value={article.slug} />
                          <input type="hidden" name="categorySlug" value={article.categorySlug} />
                          <input type="hidden" name="redirectTo" value="/noticias" />
                          <button type="submit" className="admin-button admin-button--primary">
                            Publicar
                          </button>
                        </form>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!articles.length ? <p className="admin-empty">Todavia no hay articulos cargados.</p> : null}
        </div>
      </section>
    </AdminFrame>
  );
}
