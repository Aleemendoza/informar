import { AdminFrame } from "../_components/admin-frame";
import { requireAdminSession } from "../../lib/auth";
import { getAdminAnalyticsSnapshot } from "../../lib/data";

export default async function AdminAnalyticsPage() {
  const { supabase, user, roles } = await requireAdminSession();
  const analytics = await getAdminAnalyticsSnapshot(supabase);

  const cards = [
    ["Notas creadas", String(analytics.articleCount)],
    ["Notas publicadas", String(analytics.publishedCount)],
    ["Alertas activas", String(analytics.alertCount)],
    ["Cuentas editoriales", String(analytics.userCount)]
  ];

  return (
    <AdminFrame
      active="analytics"
      title="Analytics"
      description="Lectura operativa minima del estado del producto para redaccion y gestion editorial."
      userEmail={user.email}
      roles={roles}
    >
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
    </AdminFrame>
  );
}
