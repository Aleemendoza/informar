import Link from "next/link";
import { createSupabaseServerClient } from "@informar/supabase";

export default async function AlertsPage() {
  let alerts: Array<{ id: string; title: string; summary: string; severity: string }> = [];

  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("alerts")
      .select("id, title, summary, severity")
      .eq("is_active", true)
      .order("starts_at", { ascending: false })
      .limit(30);

    alerts = (data ?? []).map((item) => ({
      id: String(item.id),
      title: String(item.title),
      summary: String(item.summary),
      severity: String(item.severity)
    }));
  } catch {
    alerts = [];
  }

  return (
    <main className="utility-page-shell">
      <div className="container">
        <section className="utility-hero utility-hero--danger">
          <p className="kicker">Alertas</p>
          <h1>Seguimiento urgente</h1>
          <p>Cobertura rapida de clima, cortes, seguridad, rutas y servicio publico cuando el tiempo importa.</p>
        </section>

        <section className="story-list-grid">
          {alerts.map((alert) => (
            <article key={alert.id} className="story-list-card story-list-card--alert">
              <span className="story-list-label">{alert.severity}</span>
              <h2>{alert.title}</h2>
              <p>{alert.summary}</p>
            </article>
          ))}
          {!alerts.length ? (
            <p className="empty-note">
              No hay alertas activas en este momento. Podes volver a la <Link href="/">portada</Link> para seguir la
              cobertura principal.
            </p>
          ) : null}
        </section>
      </div>
    </main>
  );
}
