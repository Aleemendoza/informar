export type PermissionCode =
  | "articles:create"
  | "articles:edit"
  | "articles:approve"
  | "articles:publish"
  | "alerts:send"
  | "banners:manage"
  | "users:manage"
  | "analytics:read";

export type RoleName =
  | "superadmin"
  | "editor_jefe"
  | "periodista"
  | "redactor"
  | "moderador"
  | "comercial"
  | "analista";

const roleMatrix: Record<RoleName, PermissionCode[]> = {
  superadmin: [
    "articles:create",
    "articles:edit",
    "articles:approve",
    "articles:publish",
    "alerts:send",
    "banners:manage",
    "users:manage",
    "analytics:read"
  ],
  editor_jefe: [
    "articles:create",
    "articles:edit",
    "articles:approve",
    "articles:publish",
    "alerts:send",
    "analytics:read"
  ],
  periodista: ["articles:create", "articles:edit"],
  redactor: ["articles:create", "articles:edit"],
  moderador: ["articles:edit"],
  comercial: ["banners:manage", "analytics:read"],
  analista: ["analytics:read"]
};

export function hasPermission(role: RoleName, permission: PermissionCode) {
  return roleMatrix[role].includes(permission);
}

