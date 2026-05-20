"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
  getDevBootstrapAdminEmail,
  getDevBootstrapAdminPassword,
  hasSupabaseEnv
} from "@informar/supabase";
import {
  clearDevAdminSessionCookie,
  ensureDevAdminAccount,
  requireAdminSession,
  setDevAdminSessionCookie
} from "../lib/auth";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

async function resolveCategory(service: ReturnType<typeof createSupabaseServiceClient>, categorySlug: string) {
  if (!categorySlug) {
    return null;
  }

  const { data } = await service.from("categories").select("id, slug").eq("slug", categorySlug).maybeSingle();
  return data ?? null;
}

async function assignRoleToUser(service: ReturnType<typeof createSupabaseServiceClient>, userId: string, roleName: string) {
  const { data: role } = await service.from("roles").select("id").eq("name", roleName).maybeSingle();

  if (!role?.id) {
    throw new Error(`No existe el rol ${roleName}`);
  }

  const assigned = await service.from("user_roles").upsert(
    {
      user_id: userId,
      role_id: role.id
    },
    {
      onConflict: "user_id,role_id"
    }
  );

  if (assigned.error) {
    throw new Error(assigned.error.message);
  }
}

function getRedirectTarget(formData: FormData, fallback: string) {
  return String(formData.get("redirectTo") ?? fallback);
}

function revalidateEditorialPaths(categorySlug?: string, articleSlug?: string) {
  revalidatePath("/");
  revalidatePath("/noticias");
  revalidatePath("/alertas");
  revalidatePath("/buscar");
  if (categorySlug) {
    revalidatePath(`/categorias/${categorySlug}`);
  }
  if (articleSlug) {
    revalidatePath(`/noticias/${articleSlug}`);
  }
}

export async function signInAction(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/login?error=Faltan%20variables%20de%20Supabase%20en%20el%20env");
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  if (!email || !password) {
    redirect("/login?error=Completa%20email%20y%20contrasena");
  }

  if (
    process.env.NODE_ENV !== "production" &&
    email.toLowerCase() === getDevBootstrapAdminEmail().toLowerCase() &&
    password === getDevBootstrapAdminPassword()
  ) {
    try {
      await ensureDevAdminAccount();
      await setDevAdminSessionCookie();
      redirect("/");
    } catch (error) {
      redirect(`/login?error=${encodeURIComponent(getErrorMessage(error))}`);
    }
  }

  const supabase = await createSupabaseServerClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  await clearDevAdminSessionCookie();
  redirect("/");
}

export async function signOutAction() {
  await clearDevAdminSessionCookie();

  if (hasSupabaseEnv()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  redirect("/login");
}

export async function bootstrapAdminAction() {
  if (process.env.NODE_ENV === "production") {
    redirect("/login?error=Bootstrap%20admin%20disabled%20in%20production");
  }

  if (!hasSupabaseEnv()) {
    redirect("/login?error=Faltan%20variables%20de%20Supabase%20en%20el%20env");
  }

  try {
    await ensureDevAdminAccount();
    await setDevAdminSessionCookie();
  } catch (error) {
    redirect(`/login?error=${encodeURIComponent(getErrorMessage(error))}`);
  }

  redirect("/");
}

export async function registerEditorAccountAction(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/register?error=Faltan%20variables%20de%20Supabase%20en%20el%20env");
  }

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "").trim();

  if (!fullName || !email || !password) {
    redirect("/register?error=Completa%20nombre%2C%20email%20y%20contrasena");
  }

  const service = createSupabaseServiceClient();
  const created = await service.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName
    }
  });

  const createdUser = created.data.user;
  if (created.error && !created.error.message.toLowerCase().includes("already")) {
    redirect(`/register?error=${encodeURIComponent(created.error.message)}`);
  }

  let userId = createdUser?.id;
  if (!userId) {
    const listed = await service.auth.admin.listUsers();
    userId = listed.data.users.find((item) => item.email?.toLowerCase() === email)?.id;
  }

  if (!userId) {
    redirect("/register?error=No%20se%20pudo%20crear%20la%20cuenta");
  }

  try {
    await assignRoleToUser(service, userId, "redactor");
  } catch (error) {
    redirect(`/register?error=${encodeURIComponent(getErrorMessage(error))}`);
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    redirect(`/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/");
}

export async function createDraftArticleAction(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/login?error=Faltan%20variables%20de%20Supabase%20en%20el%20env");
  }

  const redirectTo = getRedirectTarget(formData, "/noticias");
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const contentText = String(formData.get("contentText") ?? "").trim();
  const categorySlug = String(formData.get("categorySlug") ?? "").trim();
  const coverImageUrl = String(formData.get("coverImageUrl") ?? "").trim();
  const aiSummary = String(formData.get("aiSummary") ?? "").trim();
  const seoTitle = String(formData.get("seoTitle") ?? "").trim();
  const seoDescription = String(formData.get("seoDescription") ?? "").trim();
  const isBreaking = formData.get("isBreaking") === "on";
  const isFeatured = formData.get("isFeatured") === "on";

  if (!title) {
    redirect(`${redirectTo}?error=El%20titulo%20es%20obligatorio`);
  }

  const { supabase, user, roles } = await requireAdminSession();
  if (!roles.some((role) => ["superadmin", "editor_jefe", "periodista", "redactor"].includes(role))) {
    redirect(`${redirectTo}?error=No%20tienes%20permisos%20para%20crear%20borradores`);
  }

  const category = await resolveCategory(supabase, categorySlug);
  const articleSlug = `${slugify(title)}-${Date.now().toString().slice(-6)}`;

  const { error } = await supabase.from("articles").insert({
    title,
    slug: articleSlug,
    excerpt,
    content_text: contentText,
    content: {
      type: "doc",
      content: []
    },
    category_id: category?.id ?? null,
    author_id: user.id,
    cover_image_url: coverImageUrl || null,
    ai_summary: aiSummary || null,
    seo_title: seoTitle || title,
    seo_description: seoDescription || excerpt || title,
    is_breaking: isBreaking,
    is_featured: isFeatured,
    status: "draft"
  });

  if (error) {
    redirect(`${redirectTo}?error=${encodeURIComponent(error.message)}`);
  }

  revalidateEditorialPaths(category?.slug, articleSlug);
  redirect(`/noticias?success=Borrador%20creado`);
}

export async function publishArticleAction(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/login?error=Faltan%20variables%20de%20Supabase%20en%20el%20env");
  }

  const redirectTo = getRedirectTarget(formData, "/noticias");
  const id = String(formData.get("id") ?? "");
  const categorySlug = String(formData.get("categorySlug") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();

  if (!id) {
    redirect(`${redirectTo}?error=Falta%20el%20id%20del%20articulo`);
  }

  const { supabase, user, roles } = await requireAdminSession();
  if (!roles.some((role) => ["superadmin", "editor_jefe"].includes(role))) {
    redirect(`${redirectTo}?error=No%20tienes%20permisos%20para%20publicar`);
  }

  const { error } = await supabase
    .from("articles")
    .update({
      status: "published",
      published_at: new Date().toISOString(),
      published_by: user.id
    })
    .eq("id", id);

  if (error) {
    redirect(`${redirectTo}?error=${encodeURIComponent(error.message)}`);
  }

  revalidateEditorialPaths(categorySlug, slug);
  redirect(`/noticias?success=Nota%20publicada`);
}

export async function createAlertAction(formData: FormData) {
  if (!hasSupabaseEnv()) {
    redirect("/login?error=Faltan%20variables%20de%20Supabase%20en%20el%20env");
  }

  const title = String(formData.get("title") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const severity = String(formData.get("severity") ?? "warning").trim();

  if (!title || !summary) {
    redirect("/alertas?error=Completa%20titulo%20y%20resumen");
  }

  const { supabase, user, roles } = await requireAdminSession();
  if (!roles.some((role) => ["superadmin", "editor_jefe"].includes(role))) {
    redirect("/alertas?error=No%20tienes%20permisos%20para%20crear%20alertas");
  }

  const { error } = await supabase.from("alerts").insert({
    title,
    summary,
    severity,
    channel: "web",
    starts_at: new Date().toISOString(),
    created_by: user.id,
    is_active: true
  });

  if (error) {
    redirect(`/alertas?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/alertas");
  revalidatePath("/");
  redirect("/alertas?success=Alerta%20creada");
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Ocurrio un error inesperado";
}
