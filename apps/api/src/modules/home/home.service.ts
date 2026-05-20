import { Injectable } from "@nestjs/common";
import { createSupabaseAdminClient } from "../../lib/supabase-admin";

@Injectable()
export class HomeService {
  async getHome() {
    const supabase = createSupabaseAdminClient();
    const [{ data: featured }, { data: latest }, { data: alerts }] = await Promise.all([
      supabase
        .from("article_cards")
        .select("*")
        .eq("is_featured", true)
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(1),
      supabase
        .from("article_cards")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(10),
      supabase.from("alerts").select("id,title,severity").eq("is_active", true).limit(5)
    ]);

    return {
      featured: featured?.[0] ?? null,
      latest: latest ?? [],
      alerts: alerts ?? []
    };
  }
}
