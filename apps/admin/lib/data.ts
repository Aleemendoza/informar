export type AdminCategoryOption = {
  id: string;
  name: string;
  slug: string;
};

export type AdminArticleRow = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  status: string;
  categoryName: string;
  categorySlug: string;
  publishedAt: string;
  updatedAt: string;
  isFeatured: boolean;
  isBreaking: boolean;
};

export type AdminAlertRow = {
  id: string;
  title: string;
  summary: string;
  severity: string;
  startsAt: string;
  isActive: boolean;
};

export type AdminUserRow = {
  id: string;
  fullName: string;
  email: string;
  primaryRole: string;
  createdAt: string;
};

export async function listAdminCategories(supabase: any): Promise<AdminCategoryOption[]> {
  const { data } = await supabase.from("categories").select("id, name, slug").order("name");

  return (data ?? []).map((item) => ({
    id: String(item.id),
    name: String(item.name),
    slug: String(item.slug)
  }));
}

export async function listAdminArticlesDetailed(supabase: any): Promise<AdminArticleRow[]> {
  const { data } = await supabase
    .from("articles")
    .select("id,title,slug,excerpt,status,published_at,updated_at,is_featured,is_breaking,categories(name,slug)")
    .order("updated_at", { ascending: false })
    .limit(50);

  return (data ?? []).map((item) => {
    const category = Array.isArray(item.categories) ? item.categories[0] : item.categories;

    return {
      id: String(item.id),
      title: String(item.title),
      slug: String(item.slug),
      excerpt: String(item.excerpt ?? ""),
      status: String(item.status ?? "draft"),
      categoryName: String(category?.name ?? "Sin categoria"),
      categorySlug: String(category?.slug ?? ""),
      publishedAt: String(item.published_at ?? ""),
      updatedAt: String(item.updated_at ?? ""),
      isFeatured: Boolean(item.is_featured),
      isBreaking: Boolean(item.is_breaking)
    };
  });
}

export async function listAdminAlerts(supabase: any): Promise<AdminAlertRow[]> {
  const { data } = await supabase
    .from("alerts")
    .select("id,title,summary,severity,starts_at,is_active")
    .order("starts_at", { ascending: false })
    .limit(30);

  return (data ?? []).map((item) => ({
    id: String(item.id),
    title: String(item.title),
    summary: String(item.summary ?? ""),
    severity: String(item.severity ?? "info"),
    startsAt: String(item.starts_at ?? ""),
    isActive: Boolean(item.is_active)
  }));
}

export async function listAdminUsers(supabase: any): Promise<AdminUserRow[]> {
  const [{ data: profiles }, authUsers] = await Promise.all([
    supabase
    .from("profiles")
    .select("id,full_name,primary_role,created_at")
    .order("created_at", { ascending: false })
    .limit(50),
    supabase.auth.admin.listUsers()
  ]);

  const userMap = new Map(
    (authUsers.data.users ?? []).map((item: any) => [String(item.id), String(item.email ?? item.id)])
  );

  return (profiles ?? []).map((item) => ({
    id: String(item.id),
    fullName: String(item.full_name ?? "Sin nombre"),
    email: userMap.get(String(item.id)) ?? String(item.id),
    primaryRole: String(item.primary_role ?? "redactor"),
    createdAt: String(item.created_at ?? "")
  }));
}

export async function getAdminAnalyticsSnapshot(supabase: any) {
  const [{ count: articleCount }, { count: publishedCount }, { count: alertCount }, { count: userCount }] =
    await Promise.all([
      supabase.from("articles").select("*", { count: "exact", head: true }),
      supabase.from("articles").select("*", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("alerts").select("*", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("profiles").select("*", { count: "exact", head: true })
    ]);

  return {
    articleCount: articleCount ?? 0,
    publishedCount: publishedCount ?? 0,
    alertCount: alertCount ?? 0,
    userCount: userCount ?? 0
  };
}
