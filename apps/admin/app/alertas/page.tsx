import { AdminFrame } from "../_components/admin-frame";
import { createAlertAction } from "../actions";
import { requireAdminSession } from "../../lib/auth";
import { listAdminAlerts } from "../../lib/data";

export default async function AdminAlertsPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string; success?: string }>;
}) {
  const query = await searchParams;
  const { supabase, user, roles } = await requireAdminSession();
  const alerts = await listAdminAlerts(supabase);

  return (
    <AdminFrame
      active="alertas"
      title="Alertas"
      description="Canal rapido para publicar avisos de servicio, urgencia y seguimiento en portada."
      userEmail={user.email}
      roles={roles}
    >
      {query.error ? <div className="admin-message admin-message--error">{query.error}</div> : null}
      {query.success ? <div className="admin-message">{query.success}</div> : null}

      <section className="admin-grid admin-grid--two" style={{ marginTop: 24 }}>
        <article className="admin-panel">
          <div className="admin-panel__body">
            <p className="admin-eyebrow admin-eyebrow--accent">Nueva alerta</p>
            <h3 className="admin-panel__title">Publicar aviso</h3>
            <form action={createAlertAction} className="admin-form" style={{ marginTop: 16 }}>
              <input name="title" placeholder="Titulo de la alerta" className="admin-field" />
              <textarea name="summary" placeholder="Resumen para portada y listado" className="admin-textarea" />
              <select name="severity" className="admin-select" defaultValue="warning">
                <option value="info">Info</option>
                <option value="warning">Warning</option>
                <option value="danger">Danger</option>
                <option value="critical">Critical</option>
              </select>
              <button type="submit" className="admin-button admin-button--primary">
                Crear alerta
              </button>
            </form>
          </div>
        </article>

        <article className="admin-panel">
          <div className="admin-panel__body">
            <p className="admin-eyebrow admin-eyebrow--accent">Alertas activas</p>
            <h3 className="admin-panel__title">Listado reciente</h3>
            <div className="admin-list" style={{ marginTop: 16 }}>
              {alerts.map((alert) => (
                <div key={alert.id} className="admin-list__item">
                  <strong>{alert.title}</strong>
                  <div className="admin-list__meta">
                    <span>{alert.severity}</span>
                    <span>{alert.isActive ? "activa" : "inactiva"}</span>
                  </div>
                  <p className="admin-panel__copy">{alert.summary}</p>
                </div>
              ))}
              {!alerts.length ? <p className="admin-empty">No hay alertas cargadas.</p> : null}
            </div>
          </div>
        </article>
      </section>
    </AdminFrame>
  );
}
