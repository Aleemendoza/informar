export default function AdvertisingPage() {
  return (
    <main className="utility-page-shell">
      <div className="container page-flow">
        <section className="utility-hero">
          <p className="kicker">Comercial</p>
          <h1>Publicidad</h1>
          <p>
            La propuesta comercial prioriza formatos integrados, patrocinio de secciones y presencia de marca sin romper
            la experiencia editorial.
          </p>
        </section>

        <section className="feature-grid">
          {[
            {
              label: "Patrocinios",
              title: "Presencia editorial integrada",
              description: "Formatos claros y no invasivos para marcas, instituciones y negocios locales."
            },
            {
              label: "Secciones",
              title: "Auspicios por tematica",
              description: "Paquetes alineados a politica, economia, cultura, turismo y deportes."
            },
            {
              label: "Contacto",
              title: "Atencion comercial directa",
              description: "Equipo preparado para campañas de alcance local y provincial."
            }
          ].map((item) => (
            <article key={item.title} className="feature-card">
              <span className="feature-card__label">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
