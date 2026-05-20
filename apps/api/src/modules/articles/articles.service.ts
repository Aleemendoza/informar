import { Injectable } from "@nestjs/common";
import { createSupabaseAdminClient } from "../../lib/supabase-admin";
import { CreateArticleDto } from "./dto/create-article.dto";
import { ListArticlesQueryDto } from "./dto/list-articles-query.dto";

@Injectable()
export class ArticlesService {
  async list(filters: ListArticlesQueryDto) {
    const supabase = createSupabaseAdminClient();
    let query = supabase.from("article_cards").select("*").order("updated_at", { ascending: false });

    if (filters.status) {
      query = query.eq("status", filters.status);
    }

    const { data, error } = await query.limit(20);

    if (error) {
      throw error;
    }

    return data ?? [];
  }

  async getBySlug(slug: string) {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase.from("article_detail").select("*").eq("slug", slug).maybeSingle();

    if (error) {
      throw error;
    }

    return data;
  }

  async create(dto: CreateArticleDto) {
    const supabase = createSupabaseAdminClient();
    const slug = dto.title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");

    const { data, error } = await supabase
      .from("articles")
      .insert({
        title: dto.title,
        slug: `${slug}-${Date.now().toString().slice(-6)}`,
        excerpt: dto.excerpt,
        content_text: dto.contentText,
        content: {
          type: "doc",
          content: []
        },
        author_id: dto.authorId ?? null,
        status: "draft"
      })
      .select("*")
      .single();

    if (error) {
      throw error;
    }

    return data;
  }

  async updateStatus(id: string, status: string) {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("articles")
      .update({
        status,
        published_at: status === "published" ? new Date().toISOString() : null
      })
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      throw error;
    }

    return data;
  }
}
