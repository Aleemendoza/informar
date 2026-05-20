import { AdminFrame } from "../../_components/admin-frame";
import { createDraftArticleAction } from "../../actions";
import { requireAdminSession } from "../../../lib/auth";
import { listAdminCategories } from "../../../lib/data";

export default async function NewArticlePage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;
  const { supabase, user, roles } = await requireAdminSession();
  const categories = await listAdminCategories(supabase);

  return (
    <AdminFrame
      active="nueva"
      title="Nueva nota"
      description="Formulario editorial minimo completo para crear borradores reales con categoria, portada y SEO."
      userEmail={user.email}
      roles={roles}
    >
      {query.error ? <div className="admin-message admin-message--error">{query.error}</div> : null}

      <section className="admin-panel" style={{ marginTop: 24 }}>
        <div className="admin-panel__body">
          <form action={createDraftArticleAction} className="admin-form">
            <input type="hidden" name="redirectTo" value="/noticias/nueva" />
            <input name="title" placeholder="Titulo principal" className="admin-field" />
            <textarea name="excerpt" placeholder="Bajada o resumen corto" className="admin-textarea" />
            <textarea name="contentText" placeholder="Cuerpo inicial de la cobertura" className="admin-textarea" style={{ minHeight: 220 }} />

            <div className="admin-form__row">
              <select name="categorySlug" className="admin-select" defaultValue="">
                <option value="" disabled>
                  Seleccionar categoria
                </option>
                {categories.map((category) => (
                  <option key={category.id} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
              <input name="coverImageUrl" placeholder="URL de imagen de portada" className="admin-field" />
            </div>

            <div className="admin-form__row">
              <input name="seoTitle" placeholder="SEO title" className="admin-field" />
              <input name="seoDescription" placeholder="SEO description" className="admin-field" />
            </div>

            <textarea name="aiSummary" placeholder="Resumen IA o lectura en 20 segundos" className="admin-textarea" />

            <div className="admin-actions">
              <label>
                <input type="checkbox" name="isBreaking" /> Marcar como urgente
              </label>
              <label>
                <input type="checkbox" name="isFeatured" /> Marcar como destacada
              </label>
            </div>

            <button type="submit" className="admin-button admin-button--primary">
              Guardar borrador
            </button>
          </form>
        </div>
      </section>
    </AdminFrame>
  );
}
