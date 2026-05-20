import Link from "next/link";

export default function ReportsPage() {
  return (
    <main className="utility-page-shell">
      <div className="container page-flow">
        <section className="utility-hero">
          <p className="kicker">Informes</p>
          <h1>Informes especiales</h1>
          <p>
            Coberturas de profundidad, piezas explicativas y seguimientos que exigen mas contexto que una alerta o una
            actualizacion rapida.
          </p>
        </section>

        <section className="feature-grid">
          {[
            {
              label: "Economia",
              title: "Series y lecturas sobre precios, empleo y actividad.",
              description: "Piezas pensadas para ordenar conversaciones complejas."
            },
            {
              label: "Politica",
              title: "Claves de gestion, disputas y decisiones con impacto real.",
              description: "Contexto editorial para seguir la agenda sin perderse."
            },
            {
              label: "Sociedad",
              title: "Historias que necesitan tiempo, ritmo y explicacion.",
              description: "Coberturas pensadas para volver a leerse y compartirse."
            }
          ].map((item) => (
            <article key={item.title} className="feature-card">
              <span className="feature-card__label">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </section>

        <section className="article-sidecard">
          <p className="kicker">Navegacion</p>
          <h3>Seguir recorriendo</h3>
          <div className="article-context-list">
            <Link href="/categorias/economia">Economia</Link>
            <Link href="/categorias/politica">Politica</Link>
            <Link href="/">Volver a portada</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
