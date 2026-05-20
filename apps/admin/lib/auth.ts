import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
  getDevBootstrapAdminEmail
} from "@informar/supabase";

export const DEV_ADMIN_COOKIE = "informar_admin_dev";

type AdminUser = {
  id: string;
  email: string;
};

async function getRoleNamesForUser(service: ReturnType<typeof createSupabaseServiceClient>, userId: string) {
  const { data: roles } = await service.from("user_roles").select("roles(name)").eq("user_id", userId);

  return (roles ?? [])
    .map((item) => {
      const roleData = item.roles as { name?: string } | { name?: string }[] | null;
      if (Array.isArray(roleData)) {
        return roleData[0]?.name ?? "";
      }

      return roleData?.name ?? "";
    })
    .filter(Boolean);
}

export async function setDevAdminSessionCookie() {
  if (process.env.NODE_ENV === "production") {
    return;
  }

  const store = await cookies();
  store.set(DEV_ADMIN_COOKIE, getDevBootstrapAdminEmail(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });
}

export async function clearDevAdminSessionCookie() {
  const store = await cookies();
  store.set(DEV_ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: new Date(0)
  });
}

export async function ensureDevAdminAccount(): Promise<AdminUser> {
  const service = createSupabaseServiceClient();
  const email = getDevBootstrapAdminEmail();

  const listed = await service.auth.admin.listUsers();
  let user = listed.data.users.find((item) => item.email?.toLowerCase() === email.toLowerCase()) ?? null;

  if (!user) {
    const created = await service.auth.admin.createUser({
      email,
      password: process.env.DEV_BOOTSTRAP_ADMIN_PASSWORD ?? "Admin123456!",
      email_confirm: true,
      user_metadata: {
        full_name: "Admin Informar"
      }
    });

    if (created.error || !created.data.user) {
      throw new Error(created.error?.message ?? "No se pudo crear el admin demo");
    }

    user = created.data.user;
  }

  const { data: role } = await service.from("roles").select("id").eq("name", "superadmin").maybeSingle();
  if (!role?.id) {
    throw new Error("No existe el rol superadmin");
  }

  const assigned = await service.from("user_roles").upsert(
    {
      user_id: user.id,
      role_id: role.id
    },
    {
      onConflict: "user_id,role_id"
    }
  );

  if (assigned.error) {
    throw new Error(assigned.error.message);
  }

  return {
    id: user.id,
    email: user.email ?? email
  };
}

export async function requireAdminSession() {
  const sessionClient = await createSupabaseServerClient();
  const service = createSupabaseServiceClient();
  const {
    data: { user }
  } = await sessionClient.auth.getUser();

  if (user) {
    const roles = await getRoleNamesForUser(service, user.id);
    if (!roles.length) {
      redirect("/login?error=Tu%20usuario%20no%20tiene%20roles%20editoriales");
    }

    return {
      supabase: service,
      user: {
        id: user.id,
        email: user.email ?? user.id
      },
      roles
    };
  }

  if (process.env.NODE_ENV !== "production") {
    const store = await cookies();
    const devCookie = store.get(DEV_ADMIN_COOKIE)?.value;
    if (devCookie === getDevBootstrapAdminEmail()) {
      const devUser = await ensureDevAdminAccount();
      const roles = await getRoleNamesForUser(service, devUser.id);

      return {
        supabase: service,
        user: devUser,
        roles: roles.length ? roles : ["superadmin"]
      };
    }
  }

  redirect("/login");
}
