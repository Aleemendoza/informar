import type { MetadataRoute } from "next";
import { createSupabaseServerClient } from "@informar/supabase";
import { listLatestPublishedArticleLinks, listPublicCategories } from "@informar/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "hourly", priority: 1 },
    { url: `${baseUrl}/categorias`, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/buscar`, changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/alertas`, changeFrequency: "hourly", priority: 0.8 },
    { url: `${baseUrl}/editorial`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/informes`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/videos`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${baseUrl}/terminos`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/privacidad`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${baseUrl}/publicidad`, changeFrequency: "monthly", priority: 0.3 }
  ];

  try {
    const supabase = await createSupabaseServerClient();
    const [articles, categories] = await Promise.all([
      listLatestPublishedArticleLinks(supabase, 500),
      listPublicCategories(supabase)
    ]);

    return staticRoutes.concat(
      (articles ?? []).map((item) => ({
        url: `${baseUrl}/noticias/${item.slug}`,
        lastModified: item.publishedAt ?? undefined,
        changeFrequency: "hourly",
        priority: 0.7
      })),
      (categories ?? []).map((item) => ({
        url: `${baseUrl}/categorias/${item.slug}`,
        changeFrequency: "daily",
        priority: 0.6
      }))
    );
  } catch {
    return staticRoutes;
  }
}
