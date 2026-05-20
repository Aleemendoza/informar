import Link from "next/link";
import { AdminFrame } from "./_components/admin-frame";
import { requireAdminSession } from "../lib/auth";
import { getAdminAnalyticsSnapshot, listAdminAlerts, listAdminArticlesDetailed } from "../lib/data";

export default async function AdminHomePage({
  searchParams
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const query = await searchParams;
  const { supabase, user, roles } = await requireAdminSession();
  const [articles, alerts, analytics] = await Promise.all([
    listAdminArticlesDetailed(supabase),
    listAdminAlerts(supabase),
    getAdminAnalyticsSnapshot(supabase)
  ]);

  const cards = [
    ["Notas totales", String(analytics.articleCount)],
    ["Publicadas", String(analytics.publishedCount)],
    ["Alertas activas", String(analytics.alertCount)],
    ["Usuarios", String(analytics.userCount)]
  ];

  return (
    <AdminFrame
      active="dashboard"
      title="Tablero de redaccion"
      description="Estado general del medio, accesos rapidos para publicar y control editorial operativo."
      userEmail={user.email}
      roles={roles}
    >
      {query.error ? <div className="admin-message admin-message--error">{query.error}</div> : null}
      {query.success ? <div className="admin-message">{query.success}</div> : null}

      <section className="admin-grid admin-grid--cards" style={{ marginTop: 24 }}>
        {cards.map(([label, value]) => (
          <article key={label} className="admin-panel">
            <div className="admin-panel__body">
              <p style={{ margin: 0, color: "#6f6a66" }}>{label}</p>
              <p className="admin-card-metric">{value}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="admin-grid admin-grid--two" style={{ marginTop: 24 }}>
        <article className="admin-panel">
          <div className="admin-panel__body">
            <p className="admin-eyebrow admin-eyebrow--accent">Acciones rapidas</p>
            <h3 className="admin-panel__title">Flujo editorial</h3>
            <p className="admin-panel__copy">
              Entra directo a crear una nota, revisar borradores o publicar las piezas que ya esten listas.
            </p>
            <div className="admin-actions" style={{ marginTop: 16 }}>
              <Link href="/noticias/nueva" className="admin-button admin-button--primary">
                Nueva nota
              </Link>
              <Link href="/noticias" className="admin-button admin-button--secondary">
                Ver noticias
              </Link>
              <Link href="/alertas" className="admin-button admin-button--secondary">
                Gestionar alertas
              </Link>
            </div>
          </div>
        </article>

        <article className="admin-panel">
          <div className="admin-panel__body">
            <p className="admin-eyebrow admin-eyebrow--accent">En vivo</p>
            <h3 className="admin-panel__title">Resumen operativo</h3>
            <div className="admin-list" style={{ marginTop: 16 }}>
              <div className="admin-list__item">
                <strong>{articles[0]?.title ?? "Todavia no hay notas cargadas."}</strong>
                <div className="admin-list__meta">
                  <span>{articles[0]?.status ?? "sin actividad"}</span>
                  <span>{articles[0]?.categoryName ?? "sin categoria"}</span>
                </div>
              </div>
              <div className="admin-list__item">
                <strong>{alerts[0]?.title ?? "Sin alertas activas."}</strong>
                <div className="admin-list__meta">
                  <span>{alerts[0]?.severity ?? "info"}</span>
                  <span>{alerts[0]?.isActive ? "activa" : "inactiva"}</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>
    </AdminFrame>
  );
}
