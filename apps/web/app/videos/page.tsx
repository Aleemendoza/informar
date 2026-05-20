import Link from "next/link";

export default function VideosPage() {
  return (
    <main className="utility-page-shell">
      <div className="container page-flow">
        <section className="utility-hero">
          <p className="kicker">Video</p>
          <h1>Coberturas en video</h1>
          <p>
            Piezas breves, clips de actualidad y formato visual para seguir el pulso del dia con una logica mobile-first.
          </p>
        </section>

        <section className="reel-grid">
          {[1, 2, 3, 4].map((item) => (
            <article key={item} className="reel-card">
              <div className={`reel-card__thumb reel-card__thumb--${item}`} />
              <div className="reel-card__body">
                <span>Video</span>
                <strong>Bloque preparado para clips, coberturas verticales y recortes sociales.</strong>
              </div>
            </article>
          ))}
        </section>

        <section className="article-sidecard">
          <p className="kicker">Seguir mirando</p>
          <h3>Entradas rapidas</h3>
          <div className="article-context-list">
            <Link href="/buscar?q=video">Buscar videos</Link>
            <Link href="/alertas">Alertas</Link>
            <Link href="/">Volver a portada</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
