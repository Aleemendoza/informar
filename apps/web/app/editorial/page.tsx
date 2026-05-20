import Link from "next/link";

export default function EditorialPage() {
  return (
    <main className="utility-page-shell">
      <div className="container page-flow">
        <section className="utility-hero">
          <p className="kicker">Editorial</p>
          <h1>Nuestra mirada</h1>
          <p>
            Informar Jujuy es un diario digital pensado para explicar rapido, cubrir con criterio y mantener una
            experiencia limpia en movil.
          </p>
        </section>

        <section className="feature-grid">
          {[
            {
              label: "Cobertura",
              title: "La agenda se ordena por impacto, no por acumulacion.",
              description: "La portada prioriza urgencia, contexto y lectura veloz."
            },
            {
              label: "Criterio",
              title: "Cada historia tiene que poder entenderse en segundos.",
              description: "Titulos claros, contexto breve y navegacion directa."
            },
            {
              label: "Producto",
              title: "La experiencia esta diseñada para volver todos los dias.",
              description: "Mobile-first, visual y preparada para video, alertas y seguimiento."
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
          <p className="kicker">Explorar</p>
          <h3>Entradas utiles</h3>
          <div className="article-context-list">
            <Link href="/informes">Informes especiales</Link>
            <Link href="/videos">Coberturas en video</Link>
            <Link href="/">Volver a portada</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
