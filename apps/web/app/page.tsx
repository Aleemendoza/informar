import Link from "next/link";
import { unstable_noStore as noStore } from "next/cache";
import { Pill, SectionShell } from "@informar/ui";
import { createSupabaseServerClient } from "@informar/supabase";
import { getHomePayload, type HomePayload } from "@informar/content";
import { NewsProxyConsole } from "./_components/news-proxy-console";
import { WeatherRibbon } from "./_components/weather-ribbon";
import { getJujuyNewsProxyPayload, type ProxyArticle } from "../lib/news-proxy";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type DisplayStory = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  href: string;
  imageUrl?: string;
  isBreaking?: boolean;
};

type EditorialSection = {
  label: string;
  slug: string;
};

function dedupeStories(stories: DisplayStory[]) {
  const seen = new Set<string>();

  return stories.filter((story) => {
    if (seen.has(story.id)) {
      return false;
    }

    seen.add(story.id);
    return true;
  });
}

function takeStorySlice(stories: DisplayStory[], start: number, count: number) {
  return stories.slice(start, start + count);
}

async function loadHomeData(): Promise<HomePayload> {
  try {
    const supabase = await createSupabaseServerClient();
    return await getHomePayload(supabase);
  } catch {
    return {
      featured: null,
      latest: [],
      mapMarkers: [],
      alerts: []
    };
  }
}

async function loadProxyNews() {
  try {
    return await getJujuyNewsProxyPayload();
  } catch (error) {
    console.error("[news-proxy][page] loadProxyNews failed", error);
    return {
      headlines: null,
      everything: null,
      debug: {
        proxyUrlPresent: Boolean(process.env.NEWS_PROXY_URL),
        anonKeyPresent: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
        requests: [
          {
            endpoint: "loadProxyNews",
            url: process.env.NEWS_PROXY_URL ?? "",
            query: "",
            ok: false,
            error: error instanceof Error ? error.message : "Unknown loadProxyNews error"
          }
        ]
      }
    };
  }
}

function articleHref(slug: string) {
  return `/noticias/${slug}`;
}

function toDisplayStory(article: HomePayload["latest"][number]): DisplayStory {
  return {
    id: article.id,
    title: article.title,
    excerpt: article.excerpt,
    category: article.category,
    href: articleHref(article.slug),
    imageUrl: article.coverImageUrl,
    isBreaking: article.isBreaking
  };
}

function toProxyStory(article: ProxyArticle, index: number): DisplayStory {
  const sourceName = article.source?.name?.trim() || "Jujuy";

  return {
    id: `${sourceName}-${index}-${article.publishedAt ?? "now"}`,
    title: String(article.title ?? "Actualizacion de Jujuy"),
    excerpt: String(article.description ?? article.content ?? "Cobertura disponible desde el proxy de noticias."),
    category: sourceName,
    href: String(article.url ?? "/buscar"),
    imageUrl: String(article.urlToImage ?? "")
  };
}

const fallbackHero: DisplayStory = {
  id: "hero-editorial",
  title: "Una portada pensada para entender Jujuy en segundos.",
  excerpt: "Cobertura clara, ritmo visual y lectura movil para seguir lo importante sin ruido ni sobrecarga.",
  category: "Portada",
  href: "/buscar"
};

const fallbackLiveStories: DisplayStory[] = [
  {
    id: "live-1",
    title: "Politica, economia y agenda publica con lectura agil.",
    excerpt: "El foco editorial prioriza contexto, servicio y claridad.",
    category: "Politica",
    href: "/categorias/politica"
  },
  {
    id: "live-2",
    title: "Alertas, urgencias y seguimiento minuto a minuto.",
    excerpt: "La navegacion centraliza lo que necesita atencion inmediata.",
    category: "Alertas",
    href: "/alertas"
  },
  {
    id: "live-3",
    title: "Video, recortes breves y lectura rapida para movil.",
    excerpt: "La portada combina profundidad editorial y consumo veloz.",
    category: "Video",
    href: "/buscar"
  },
  {
    id: "live-4",
    title: "Secciones curadas para seguir Jujuy por tema.",
    excerpt: "La portada ordena lo importante antes que la cronologia.",
    category: "Cobertura",
    href: "/buscar"
  }
];

const fallbackReels: DisplayStory[] = [
  {
    id: "reel-1",
    title: "Claves del dia en formato breve",
    excerpt: "Resumen visual para abrir la jornada.",
    category: "Shorts",
    href: "/buscar"
  },
  {
    id: "reel-2",
    title: "Que cambio desde la manana",
    excerpt: "Actualizacion rapida con foco editorial.",
    category: "Live",
    href: "/alertas"
  },
  {
    id: "reel-3",
    title: "La historia detras del titular",
    excerpt: "Contexto corto para no perder matices.",
    category: "Contexto",
    href: "/buscar"
  },
  {
    id: "reel-4",
    title: "Lo que vale compartir hoy",
    excerpt: "Contenido listo para consumo movil.",
    category: "Social",
    href: "/buscar"
  }
];

const fallbackShowcase: DisplayStory[] = [
  {
    id: "showcase-1",
    title: "Una home que prioriza jerarquia, no amontonamiento.",
    excerpt: "El centro es la lectura, no la friccion visual.",
    category: "Edicion",
    href: "/buscar"
  },
  {
    id: "showcase-2",
    title: "Economia local con contexto y sintesis.",
    excerpt: "Seguimiento claro para entender impacto real.",
    category: "Economia",
    href: "/categorias/economia"
  },
  {
    id: "showcase-3",
    title: "Cultura, agenda y vida social con mejor descubrimiento.",
    excerpt: "Cobertura modular y respirable para movil.",
    category: "Cultura",
    href: "/categorias/cultura"
  },
  {
    id: "showcase-4",
    title: "Deportes y conversacion social en una misma portada.",
    excerpt: "Mas ritmo visual y menos bloques repetidos.",
    category: "Deportes",
    href: "/categorias/deportes"
  }
];

const fallbackUpdates: DisplayStory[] = [
  {
    id: "update-1",
    title: "Seguimiento continuo de politica, economia y servicio.",
    excerpt: "La agenda se actualiza durante todo el dia.",
    category: "Ahora",
    href: "/buscar"
  },
  {
    id: "update-2",
    title: "Cobertura movil primero, lectura clara y carga liviana.",
    excerpt: "El producto favorece velocidad y comprension.",
    category: "Mobile",
    href: "/buscar"
  },
  {
    id: "update-3",
    title: "Narrativa visual para historias que importan.",
    excerpt: "Mas senal editorial, menos ruido estructural.",
    category: "Visual",
    href: "/buscar"
  }
];

const trendingTopics = ["Elecciones", "Paritarias", "Inflacion", "Turismo", "Deportes", "Cultura"];
const editorialSections: EditorialSection[] = [
  { label: "Politica", slug: "politica" },
  { label: "Economia", slug: "economia" },
  { label: "Cultura", slug: "cultura" },
  { label: "Deportes", slug: "deportes" },
  { label: "Sociedad", slug: "sociedad" },
  { label: "Turismo", slug: "turismo" }
];

export default async function HomePage() {
  noStore();
  const [data, proxyNews] = await Promise.all([loadHomeData(), loadProxyNews()]);
  const featured = data.featured ? toDisplayStory(data.featured) : fallbackHero;
  const proxyStories = (proxyNews.everything?.articles ?? []).map(toProxyStory);
  const effectiveFeatured =
    data.featured ? featured : proxyStories[0] ? proxyStories[0] : fallbackHero;
  const latestStories = dedupeStories(data.latest.map(toDisplayStory)).filter((story) => story.id !== effectiveFeatured.id);
  const fallbackPool = dedupeStories(proxyStories).filter((story) => story.id !== effectiveFeatured.id);
  const sourcePool = latestStories.length ? latestStories : fallbackPool;

  const liveStories = takeStorySlice(sourcePool, 0, 4).length
    ? takeStorySlice(sourcePool, 0, 4)
    : fallbackLiveStories;
  const reels = takeStorySlice(sourcePool, 4, 4).length
    ? takeStorySlice(sourcePool, 4, 4)
    : fallbackReels;
  const showcase = takeStorySlice(sourcePool, 8, 4).length
    ? takeStorySlice(sourcePool, 8, 4)
    : fallbackShowcase;
  const updates = takeStorySlice(sourcePool, 12, 6).length
    ? takeStorySlice(sourcePool, 12, 6)
    : fallbackUpdates;

  return (
    <main className="site-shell">
      <NewsProxyConsole headlines={proxyNews.headlines} everything={proxyNews.everything} debug={proxyNews.debug} />

      {!!data.alerts.length && (
        <section className="breaking-strip">
          <div className="container breaking-strip__inner">
            <strong>Ultimo momento</strong>
            <div className="breaking-strip__items">
              {data.alerts.slice(0, 3).map((alert) => (
                <span key={alert.id}>{alert.title}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container weather-ribbon-row">
        <WeatherRibbon />
      </section>

      <div className="container hero-grid-wrap">
        <div className="hero-grid">
        <section
          className="hero-panel"
          style={
            effectiveFeatured.imageUrl
              ? {
                  background: `linear-gradient(140deg, rgba(17, 17, 17, 0.82), rgba(17, 17, 17, 0.52)), url(${effectiveFeatured.imageUrl}) center/cover`
                }
              : undefined
          }
        >
          <div className="hero-panel__backdrop" />
          <div className="hero-panel__content">
            <div className="hero-panel__pills">
              {effectiveFeatured.isBreaking ? <Pill tone="danger">Ultimo momento</Pill> : null}
            </div>

            <p className="kicker kicker--light">La historia que abre el dia</p>
            <h2 className="hero-title">{effectiveFeatured.title}</h2>
            <p className="hero-summary">{effectiveFeatured.excerpt}</p>

            <div className="hero-actions">
              <Link href={effectiveFeatured.href } className="cta-primary">
                Abrir cobertura
              </Link>
              <Link href="/alertas" className="cta-secondary">
                Ver alertas
              </Link>
            </div>
          </div>
        </section>

        <aside className="hero-sidebar">
          <section className="status-rail">
            <div className="status-rail__header">
              <p className="kicker">Que pasa ahora</p>
              <h3>Lo importante, sin rodeos.</h3>
            </div>
            <div className="story-stack">
              {liveStories.map((story) => (
                <Link href={story.href} key={story.id} className="story-stack__item">
                  <strong>{story.title}</strong>
                </Link>
              ))}
            </div>
          </section>

          <section className="brief-card">
            <p className="kicker kicker--light">Brief de la manana</p>
            <h4>Una portada hecha para escanear rapido.</h4>
            <ul className="brief-list">
              <li>La apertura prioriza urgencia, contexto y lectura movil.</li>
              <li>Las secciones ordenan la agenda antes que la cronologia pura.</li>
              <li>Video, alertas y cobertura en foco conviven sin ruido visual.</li>
            </ul>
          </section>
        </aside>
        </div>
      </div>

      <section className="container section-stack">
        <div className="editorial-grid">
          <SectionShell eyebrow="Video first" title="Reels y clips">
            <div className="reel-grid">
              {reels.map((story, index) => (
                <Link href={story.href} key={story.id} className="reel-card">
                  <div
                    className={`reel-card__thumb ${story.imageUrl ? "" : `reel-card__thumb--${(index % 4) + 1}`}`}
                    style={story.imageUrl ? { background: `linear-gradient(180deg, rgba(17, 17, 17, 0.04), rgba(17, 17, 17, 0.76)), url(${story.imageUrl}) center/cover` } : undefined}
                  />
                  <div className="reel-card__body">
                    <strong>{story.title}</strong>
                  </div>
                </Link>
              ))}
            </div>
          </SectionShell>

          <SectionShell eyebrow="Conversacion" title="Temas en circulacion">
            <div className="topic-grid">
              {trendingTopics.map((topic) => (
                <Link href={`/buscar?q=${encodeURIComponent(topic)}`} key={topic} className="topic-chip">
                  #{topic}
                </Link>
              ))}
            </div>
            <div className="utility-list">
              {[
                {
                  title: "Lo mas compartido",
                  description: "Historias con alcance social alto y lectura instantanea."
                },
                {
                  title: "Lo que sube ahora",
                  description: "Senales editoriales sobre lo que gana atencion en la jornada."
                },
                {
                  title: "Que mirar al cierre",
                  description: "Piezas que condensan la conversacion publica del dia."
                }
              ].map((item) => (
                <article key={item.title} className="utility-card">
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </SectionShell>
        </div>

        <SectionShell eyebrow="Protagonistas" title="Cobertura destacada">
          <div className="showcase-grid">
            {showcase.map((story, index) => (
              <Link
                href={story.href}
                key={story.id}
                className={index === 0 ? "showcase-card showcase-card--lead" : "showcase-card"}
                style={
                  index === 0 && story.imageUrl
                    ? {
                        background: `linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.9)), url(${story.imageUrl}) center/cover`
                      }
                    : undefined
                }
              >
                <h3>{story.title}</h3>
                <p>{story.excerpt}</p>
              </Link>
            ))}
          </div>
        </SectionShell>

        <section className="signal-band">
          {[
            {
              title: "Economia y bolsillo",
              description: "Seguimiento de precios, empleo, actividad y decisiones que impactan en la vida diaria."
            },
            {
              title: "Agenda y cultura",
              description: "Eventos, escenas locales y descubrimientos para salir del flujo puramente urgente."
            },
            {
              title: "Deportes y pulso social",
              description: "Cobertura breve, visual y compartible para lo que mueve conversacion real."
            }
          ].map((item) => (
            <article key={item.title}>
              <p className="kicker kicker--light">En foco</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </section>

        <div className="secondary-grid">
          <SectionShell eyebrow="Actualizaciones" title="Pulso continuo">
            <div className="mini-rail">
              {updates.map((story) => (
                <Link href={story.href} key={story.id} className="mini-rail__item">
                  <strong>{story.title}</strong>
                </Link>
              ))}
            </div>
          </SectionShell>

          <SectionShell eyebrow="Secciones" title="Entrar por tema">
            <div className="chip-grid">
              {editorialSections.map((item) => (
                <Link href={`/categorias/${item.slug}`} key={item.slug} className="chip-card">
                  {item.label}
                </Link>
              ))}
            </div>
          </SectionShell>

          <SectionShell eyebrow="Lectura asistida" title="Herramientas de contexto">
            <div className="assistant-list">
              <div>Leer en 20 segundos</div>
              <div>Explicado simple</div>
              <div>Que paso antes</div>
              <div>Historias relacionadas</div>
            </div>
          </SectionShell>

          <SectionShell eyebrow="Descubrimiento" title="Mas formas de entrar">
            <div className="section-links">
              <Link href="/buscar?q=ultimo+momento" className="section-link">
                Ultimo momento
              </Link>
              <Link href="/buscar?q=turismo" className="section-link">
                Turismo
              </Link>
              <Link href="/buscar?q=deportes" className="section-link">
                Deportes
              </Link>
              <Link href="/buscar?q=cultura" className="section-link">
                Cultura
              </Link>
            </div>
            <div className="quick-picks">
              <Link href="/alertas" className="utility-card">
                <strong>Alertas activas</strong>
                <p>Un punto de entrada directo para urgencias, servicio y cobertura critica.</p>
              </Link>
            </div>
          </SectionShell>
        </div>

        <SectionShell eyebrow="Cobertura expandida" title="Lo que sigue">
          <div className="feature-grid">
            {[
              {
                label: "Opinion",
                title: "Lecturas que interpretan la agenda sin perder precision.",
                description: "Analisis, contexto y mirada editorial con una presentacion limpia.",
                href: "/buscar?q=opinion"
              },
              {
                label: "Agenda",
                title: "Eventos, salidas y actividad cultural ordenados para descubrir rapido.",
                description: "Una capa util para volver al producto todos los dias.",
                href: "/buscar?q=agenda"
              },
              {
                label: "Turismo",
                title: "Paisaje, escapadas y propuestas visuales con logica mobile-first.",
                description: "Historias inspiracionales sin romper la identidad periodistica.",
                href: "/buscar?q=turismo"
              }
            ].map((item) => (
              <Link href={item.href} key={item.title} className="feature-card">
                <span className="feature-card__label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="feature-card__footer">Abrir seccion</div>
              </Link>
            ))}
          </div>
        </SectionShell>
      </section>
    </main>
  );
}
