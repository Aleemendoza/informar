import { createSupabaseServerClient } from "@informar/supabase";
import { listLatestPublishedArticleLinks } from "@informar/content";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  try {
    const supabase = await createSupabaseServerClient();
    const data = await listLatestPublishedArticleLinks(supabase, 30);

    const items = (data ?? [])
      .map(
        (item) => `
          <item>
            <title><![CDATA[${item.title ?? ""}]]></title>
            <link>${baseUrl}/noticias/${item.slug}</link>
            <description><![CDATA[${item.excerpt ?? ""}]]></description>
            <pubDate>${item.publishedAt ?? new Date().toUTCString()}</pubDate>
          </item>
        `
      )
      .join("");

    return new Response(
      `<?xml version="1.0" encoding="UTF-8" ?>
      <rss version="2.0">
        <channel>
          <title>Informar Jujuy</title>
          <link>${baseUrl}</link>
          <description>Centro vivo de informacion provincial de Jujuy</description>
          ${items}
        </channel>
      </rss>`,
      {
        headers: {
          "Content-Type": "application/rss+xml; charset=utf-8"
        }
      }
    );
  } catch {
    return new Response(null, { status: 204 });
  }
}
