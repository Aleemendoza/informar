import type { AlertSummary, ArticleCard, ArticleDetail, ArticlePriority, MapMarker } from "@informar/types";

export interface HomePayload {
  featured: ArticleCard | null;
  latest: ArticleCard[];
  mapMarkers: MapMarker[];
  alerts: AlertSummary[];
}

export interface PublicCategory {
  id: string;
  name: string;
  slug: string;
}

export interface PublicArticleLink {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  coverImageUrl: string;
}

type CategoriaRow = {
  id: number | string;
  nombre?: string | null;
  name?: string | null;
  slug?: string | null;
};

type NoticiaRow = {
  id: number | string;
  titulo?: string | null;
  slug?: string | null;
  resumen?: string | null;
  imagen_url?: string | null;
  cover_url?: string | null;
  fecha_publicacion?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  categoria_id?: number | string | null;
  contenido?: string | null;
  destacado?: boolean | null;
  estado?: string | null;
};

function getEffectiveDateValue(item: NoticiaRow) {
  return item.fecha_publicacion ?? item.updated_at ?? item.created_at ?? "1970-01-01T00:00:00.000Z";
}

function sortNoticiasByRecency(items: NoticiaRow[]) {
  return [...items].sort((left, right) => {
    return new Date(getEffectiveDateValue(right)).getTime() - new Date(getEffectiveDateValue(left)).getTime();
  });
}

function normalizePriority(): ArticlePriority {
  return "normal";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function extractStoragePathFromUrl(url: string): string | null {
  const marker = "/storage/v1/object/public/";
  const index = url.indexOf(marker);
  if (index === -1) {
    return null;
  }

  return url.slice(index + marker.length);
}

export function getOptimizedNewsImageUrl(
  rawUrl: string | null | undefined,
  variant: "hero" | "secondary" | "small" | "list" = "secondary"
) {
  if (!rawUrl) {
    return "";
  }

  if (!rawUrl.includes("/storage/v1/object/public/")) {
    return rawUrl;
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const path = extractStoragePathFromUrl(rawUrl);

  if (!supabaseUrl || !path) {
    return rawUrl;
  }

  const { width, height } =
    variant === "hero"
      ? { width: 1200, height: 675 }
      : variant === "secondary"
        ? { width: 800, height: 600 }
        : variant === "list"
          ? { width: 320, height: 240 }
          : { width: 640, height: 360 };

  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${path}width=${width}&height=${height}&resize=cover&quality=70`;
}

function mapCategoria(item: Record<string, unknown>): PublicCategory {
  const name = String(item.nombre ?? item.name ?? "General");
  return {
    id: String(item.id),
    name,
    slug: String(item.slug ?? slugify(name))
  };
}

async function fetchCategorias(supabase: any): Promise<Record<string, PublicCategory>> {
  const { data, error } = await supabase.from("categorias").select("id,nombre,slug").limit(200);

  if (error || !Array.isArray(data)) {
    return {};
  }

  return Object.fromEntries(
    (data as Record<string, unknown>[]).map((item) => {
      const category = mapCategoria(item);
      return [category.id, category];
    })
  );
}

async function fetchNoticiasPublicadas(supabase: any, limit = 24): Promise<NoticiaRow[]> {
  const { data, error } = await supabase
    .from("noticias")
    .select("id, titulo, slug, resumen, imagen_url, cover_url, fecha_publicacion, created_at, updated_at, categoria_id, contenido, destacado, estado")
    .eq("estado", "publicado")
    .order("fecha_publicacion", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !Array.isArray(data)) {
    return [];
  }

  return sortNoticiasByRecency(data as NoticiaRow[]);
}

async function fetchNoticiaBySlug(supabase: any, slug: string): Promise<NoticiaRow | null> {
  const { data, error } = await supabase
    .from("noticias")
    .select("id, titulo, slug, resumen, imagen_url, cover_url, fecha_publicacion, created_at, updated_at, categoria_id, contenido, destacado, estado")
    .eq("slug", slug)
    .eq("estado", "publicado")
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return data as NoticiaRow;
}

function mapNoticiaCard(item: NoticiaRow, categoryMap: Record<string, PublicCategory>, variant: "hero" | "secondary" | "small" | "list" = "secondary"): ArticleCard {
  const title = String(item.titulo ?? "Sin titulo");
  const category = categoryMap[String(item.categoria_id ?? "")];
  const imageUrl = String(item.imagen_url ?? item.cover_url ?? "");

  return {
    id: String(item.id),
    slug: String(item.slug ?? slugify(title)),
    title,
    excerpt: String(item.resumen ?? ""),
    category: category?.name ?? "General",
    municipality: "Jujuy",
    publishedAt: String(item.fecha_publicacion ?? item.created_at ?? new Date().toISOString()),
    coverImageUrl: getOptimizedNewsImageUrl(imageUrl, variant),
    isBreaking: false,
    priority: normalizePriority()
  };
}

function mapNoticiaDetail(item: NoticiaRow, categoryMap: Record<string, PublicCategory>): ArticleDetail {
  const base = mapNoticiaCard(item, categoryMap, "hero");

  return {
    ...base,
    contentText: String(item.contenido ?? ""),
    updatedAt: String(item.updated_at ?? item.created_at ?? base.publishedAt),
    aiSummary: String(item.resumen ?? ""),
    seoTitle: base.title,
    seoDescription: base.excerpt
  };
}

export async function getHomePayload(supabase: any): Promise<HomePayload> {
  const [categoryMap, noticias, alertsResult] = await Promise.all([
    fetchCategorias(supabase),
    fetchNoticiasPublicadas(supabase, 72),
    supabase.from("alerts").select("id,title,severity").eq("is_active", true).limit(5)
  ]);

  const latest = noticias.map((item, index) =>
    mapNoticiaCard(item, categoryMap, index === 0 ? "hero" : "secondary")
  );
  const featuredRow = noticias[0] ?? null;

  return {
    featured: featuredRow ? mapNoticiaCard(featuredRow, categoryMap, "hero") : null,
    latest,
    mapMarkers: [],
    alerts: ((alertsResult.data ?? []) as Record<string, unknown>[]).map((item) => ({
      id: String(item.id),
      title: String(item.title ?? ""),
      severity: String(item.severity ?? "normal")
    }))
  };
}

export async function getPublishedArticleBySlug(supabase: any, slug: string): Promise<ArticleDetail | null> {
  const [categoryMap, noticia] = await Promise.all([fetchCategorias(supabase), fetchNoticiaBySlug(supabase, slug)]);

  if (!noticia) {
    return null;
  }

  return mapNoticiaDetail(noticia, categoryMap);
}

export async function getRelatedPublishedArticles(
  supabase: any,
  slug: string,
  categorySlug?: string,
  limit = 3
): Promise<PublicArticleLink[]> {
  const [categoryMap, noticias] = await Promise.all([fetchCategorias(supabase), fetchNoticiasPublicadas(supabase, 40)]);

  return noticias
    .map((item) => mapNoticiaCard(item, categoryMap, "list"))
    .filter((item) => item.slug !== slug && (!categorySlug || slugify(item.category) === categorySlug))
    .slice(0, limit)
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      publishedAt: item.publishedAt,
      category: item.category,
      coverImageUrl: item.coverImageUrl
    }));
}

export async function listPublicCategories(supabase: any): Promise<PublicCategory[]> {
  return Object.values(await fetchCategorias(supabase)).sort((a, b) => a.name.localeCompare(b.name));
}

export async function listArticlesByCategorySlug(
  supabase: any,
  slug: string,
  limit = 20
): Promise<{ category: PublicCategory | null; articles: PublicArticleLink[] }> {
  const [categoryMap, noticias] = await Promise.all([fetchCategorias(supabase), fetchNoticiasPublicadas(supabase, 60)]);
  const category = Object.values(categoryMap).find((item) => item.slug === slug) ?? null;

  const articles = noticias
    .map((item) => mapNoticiaCard(item, categoryMap, "list"))
    .filter((item) => slugify(item.category) === slug)
    .slice(0, limit)
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      publishedAt: item.publishedAt,
      category: item.category,
      coverImageUrl: item.coverImageUrl
    }));

  return { category, articles };
}

export async function searchPublishedArticles(supabase: any, q: string, limit = 20): Promise<PublicArticleLink[]> {
  const [categoryMap, noticias] = await Promise.all([fetchCategorias(supabase), fetchNoticiasPublicadas(supabase, 80)]);
  const query = q.trim().toLowerCase();

  return noticias
    .map((item) => mapNoticiaCard(item, categoryMap, "list"))
    .filter((item) => [item.title, item.excerpt, item.category].join(" ").toLowerCase().includes(query))
    .slice(0, limit)
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      title: item.title,
      excerpt: item.excerpt,
      publishedAt: item.publishedAt,
      category: item.category,
      coverImageUrl: item.coverImageUrl
    }));
}

export async function listLatestPublishedArticleLinks(supabase: any, limit = 30): Promise<PublicArticleLink[]> {
  const [categoryMap, noticias] = await Promise.all([fetchCategorias(supabase), fetchNoticiasPublicadas(supabase, limit)]);

  return noticias.map((item) => {
    const article = mapNoticiaCard(item, categoryMap, "list");

    return {
      id: article.id,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      publishedAt: article.publishedAt,
      category: article.category,
      coverImageUrl: article.coverImageUrl
    };
  });
}

export async function listAdminArticles(supabase: any) {
  const [categoryMap, noticias] = await Promise.all([fetchCategorias(supabase), fetchNoticiasPublicadas(supabase, 20)]);
  return noticias.map((item) => mapNoticiaCard(item, categoryMap, "list"));
}

export async function createDraftArticle(
  supabase: any,
  input: {
    title: string;
    slug: string;
    excerpt: string;
    contentText: string;
    authorId: string;
  }
) {
  const { data } = await supabase
    .from("articles")
    .insert({
      title: input.title,
      slug: input.slug,
      excerpt: input.excerpt,
      content_text: input.contentText,
      author_id: input.authorId,
      status: "draft"
    })
    .select("id, slug")
    .single();

  return data;
}
