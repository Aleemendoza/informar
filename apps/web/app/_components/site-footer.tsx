import Link from "next/link";
import { createSupabaseServerClient } from "@informar/supabase";
import { listLatestPublishedArticleLinks } from "@informar/content";

const sectionLinks = [
  { label: "Politica", href: "/categorias/politica" },
  { label: "Economia", href: "/categorias/economia" },
  { label: "Cultura", href: "/categorias/cultura" },
  { label: "Deportes", href: "/categorias/deportes" },
  { label: "Agenda", href: "/categorias/agenda" },
  { label: "Alertas", href: "/alertas" },
  { label: "Videos", href: "/videos" },
  { label: "Informes", href: "/informes" }
];

const productLinks = [
  { label: "Editorial", href: "/editorial" },
  { label: "Categorias", href: "/categorias" },
  { label: "Publicidad", href: "/publicidad" },
  { label: "RSS", href: "/rss.xml" },
  { label: "Canal de WhatsApp", href: "https://wa.me/543884000000", external: true },
  { label: "Canal de Telegram", href: "https://t.me/InformarJujuy", external: true },
  { label: "Contacto comercial", href: "mailto:comercial@informar.ar", external: true },
  { label: "Redaccion", href: "mailto:redaccion@informar.ar", external: true }
];

const legalLinks = [
  { label: "Mapa del sitio", href: "/categorias" },
  { label: "Aviso legal", href: "/terminos" },
  { label: "Politicas de privacidad", href: "/privacidad" },
  { label: "Media Kit", href: "/publicidad" }
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/informarjujuy", icon: <InstagramIcon /> },
  { label: "Facebook", href: "https://facebook.com/informarjujuy", icon: <FacebookIcon /> },
  { label: "X", href: "https://x.com/informarjujuy", icon: <XIcon /> },
  { label: "YouTube", href: "https://youtube.com/@informarjujuy", icon: <YouTubeIcon /> },
  { label: "TikTok", href: "https://tiktok.com/@informarjujuy", icon: <TikTokIcon /> },
  { label: "Telegram", href: "https://t.me/InformarJujuy", icon: <TelegramIcon /> }
];

async function loadLatestFooterStories() {
  try {
    const supabase = await createSupabaseServerClient();
    const data = await listLatestPublishedArticleLinks(supabase, 4);

    return data.map((item) => ({
      id: String(item.id),
      title: String(item.title),
      href: `/noticias/${item.slug}`
    }));
  } catch {
    return [
      {
        id: "fallback-1",
        title: "Una portada pensada para entender Jujuy con velocidad, contexto y lectura movil.",
        href: "/"
      },
      {
        id: "fallback-2",
        title: "Alertas, video y secciones editoriales para seguir la agenda sin ruido.",
        href: "/alertas"
      },
      {
        id: "fallback-3",
        title: "Coberturas especiales, informes y recorridos por categoria para entrar por tema.",
        href: "/informes"
      },
      {
        id: "fallback-4",
        title: "Un diario digital hecho para volver todos los dias desde el celular.",
        href: "/editorial"
      }
    ];
  }
}

export async function SiteFooter() {
  const latestStories = await loadLatestFooterStories();

  return (
    <>
      <section className="community-strip">
        <div className="container community-strip__inner">
          <div className="community-illustration" aria-hidden="true">
            <div className="community-illustration__bubble community-illustration__bubble--one" />
            <div className="community-illustration__bubble community-illustration__bubble--two" />
            <div className="community-illustration__phone" />
          </div>

          <div className="community-copy">
            <p className="kicker">Comunidad</p>
            <h2>Sumate a nuestros canales y recibi las noticias al instante.</h2>
            <p>
              Unite a WhatsApp o Telegram para seguir alertas, coberturas urgentes y lo mas importante del dia desde el
              celular.
            </p>
            <div className="community-actions">
              <a href="https://wa.me/543884000000" target="_blank" rel="noreferrer" className="community-button community-button--primary">
                <span className="community-button__icon">
                  <WhatsAppIcon />
                </span>
                Canal de WhatsApp
              </a>
              <a href="https://t.me/InformarJujuy" target="_blank" rel="noreferrer" className="community-button community-button--secondary">
                <span className="community-button__icon">
                  <TelegramIcon />
                </span>
                Canal de Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__magazine">
          <div className="site-footer__brand-rail">
            <Link href="/" className="site-footer__logo site-footer__logo--stacked">
              <span className="site-footer__logo-mark" />
              <span className="site-footer__logo-text">
                <span>Informar</span>
                <span>Jujuy</span>
              </span>
            </Link>

            <div className="site-footer__social-block">
              <h3>Seguinos en las redes</h3>
              <div className="social-bar social-bar--magazine" aria-label="Redes sociales">
                {socialLinks.map((item) => (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="social-icon-pill" aria-label={item.label}>
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <nav className="footer-column footer-column--news" aria-label="Ultimas noticias">
            <p className="footer-column__title footer-column__title--magazine">Ultimas noticias</p>
            <div className="footer-story-list">
              {latestStories.map((item) => (
                <Link key={item.id} href={item.href} className="footer-story-link">
                  {item.title}
                </Link>
              ))}
            </div>
          </nav>

          <nav className="footer-column" aria-label="Secciones">
            <p className="footer-column__title footer-column__title--magazine">Secciones</p>
            <div className="footer-links-grid footer-links-grid--single">
              {sectionLinks.map((item) => (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <nav className="footer-column" aria-label="Contenido y canales">
            <p className="footer-column__title footer-column__title--magazine">Contenido y canales</p>
            <div className="footer-links-grid footer-links-grid--double">
              {productLinks.map((item) =>
                item.external ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.label} href={item.href}>
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </nav>
        </div>

        <div className="container site-footer__bottom site-footer__bottom--magazine">
          <p>© 2026 Informar Jujuy</p>
          <div className="site-footer__bottom-links site-footer__bottom-links--magazine">
            {legalLinks.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 1.9A3.9 3.9 0 0 0 3.9 7.8v8.4a3.9 3.9 0 0 0 3.9 3.9h8.4a3.9 3.9 0 0 0 3.9-3.9V7.8a3.9 3.9 0 0 0-3.9-3.9H7.8Zm8.95 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 6.8A5.2 5.2 0 1 1 6.8 12 5.2 5.2 0 0 1 12 6.8Zm0 1.9A3.3 3.3 0 1 0 15.3 12 3.3 3.3 0 0 0 12 8.7Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M13.2 21v-7.2h2.45l.37-2.8H13.2V9.22c0-.81.23-1.36 1.39-1.36h1.49V5.35a18.1 18.1 0 0 0-2.17-.11c-2.15 0-3.62 1.31-3.62 3.73V11H7.8v2.8h2.49V21h2.91Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.9 3h2.87l-6.28 7.18L22 21h-5.11l-4-5.22L8.33 21H5.45l6.72-7.69L2 3h5.24l3.62 4.79L14.99 3Zm-1 16.27h1.59L6.38 4.63H4.67L17.9 19.27Z"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.58 7.19a2.97 2.97 0 0 0-2.09-2.1C17.64 4.6 12 4.6 12 4.6s-5.64 0-7.49.49a2.97 2.97 0 0 0-2.09 2.1C2 9.04 2 12 2 12s0 2.96.42 4.81a2.97 2.97 0 0 0 2.09 2.1c1.85.49 7.49.49 7.49.49s5.64 0 7.49-.49a2.97 2.97 0 0 0 2.09-2.1C22 14.96 22 12 22 12s0-2.96-.42-4.81ZM10.2 15.07V8.93L15.6 12l-5.4 3.07Z"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.6 3c.27 1.9 1.37 3.53 3.05 4.49a5.3 5.3 0 0 0 2.35.68v2.87a8.18 8.18 0 0 1-2.36-.35 8.3 8.3 0 0 1-2.98-1.67v6.17a5.21 5.21 0 1 1-5.2-5.2c.33 0 .65.03.96.09v2.99a2.32 2.32 0 1 0 1.35 2.12V3h2.83Z"
      />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M9.04 15.92 8.7 20.7c.49 0 .7-.21.95-.46l2.28-2.18 4.73 3.46c.87.48 1.48.23 1.72-.8l3.12-14.63c.35-1.28-.46-1.78-1.3-1.47L1.9 11.66c-1.25.49-1.23 1.19-.21 1.51l4.68 1.46L17.25 7.8c.51-.31.97-.14.58.2l-8.79 7.92Z"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.52 3.48A11.86 11.86 0 0 0 1.76 17.79L.5 23.5l5.85-1.22a11.86 11.86 0 0 0 5.65 1.43h.01A11.99 11.99 0 0 0 24 11.99c0-3.2-1.24-6.21-3.48-8.51ZM12 21.7a9.77 9.77 0 0 1-4.98-1.37l-.36-.21-3.47.72.74-3.38-.23-.35a9.84 9.84 0 1 1 8.3 4.59Zm5.39-7.34c-.29-.14-1.73-.85-1.99-.95-.27-.1-.46-.14-.66.14-.19.29-.75.95-.91 1.14-.17.19-.34.22-.63.07-.29-.14-1.22-.45-2.32-1.44-.86-.77-1.44-1.72-1.61-2-.17-.29-.02-.44.13-.58.13-.13.29-.34.43-.51.15-.17.19-.29.29-.48.09-.19.05-.36-.02-.51-.08-.14-.66-1.58-.9-2.17-.24-.58-.49-.5-.66-.5-.17 0-.36-.02-.56-.02-.19 0-.51.07-.78.36-.27.29-1.02 1-.98 2.44.05 1.44 1.03 2.82 1.17 3.01.15.19 2.02 3.08 4.89 4.32.68.29 1.22.47 1.63.6.68.22 1.29.19 1.77.12.54-.08 1.73-.71 1.97-1.4.24-.7.24-1.29.17-1.41-.08-.12-.27-.19-.56-.34Z"
      />
    </svg>
  );
}
