import Link from "next/link";
import type { ReactNode } from "react";
import { signOutAction } from "../actions";

type AdminFrameProps = {
  title: string;
  description: string;
  userEmail: string;
  roles: string[];
  active: "dashboard" | "noticias" | "nueva" | "alertas" | "usuarios" | "analytics";
  children: ReactNode;
};

const navItems = [
  { key: "dashboard", label: "Dashboard", href: "/" },
  { key: "noticias", label: "Noticias", href: "/noticias" },
  { key: "nueva", label: "Nueva nota", href: "/noticias/nueva" },
  { key: "alertas", label: "Alertas", href: "/alertas" },
  { key: "usuarios", label: "Usuarios", href: "/usuarios" },
  { key: "analytics", label: "Analytics", href: "/analytics" }
] as const;

export function AdminFrame({ title, description, userEmail, roles, active, children }: AdminFrameProps) {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <p className="admin-eyebrow">Panel editorial</p>
        <h1 className="admin-brand">Informar Admin</h1>
        <p className="admin-sidebar__copy">Operacion, curacion, alertas y distribucion desde una consola unificada.</p>

        <div className="admin-usercard">
          <strong>{userEmail}</strong>
          <span>{roles.join(", ") || "sin rol"}</span>
        </div>

        <nav className="admin-nav" aria-label="Navegacion del panel">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={item.key === active ? "admin-nav__link admin-nav__link--active" : "admin-nav__link"}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form action={signOutAction} className="admin-signout">
          <button type="submit" className="admin-button admin-button--ghost">
            Cerrar sesion
          </button>
        </form>
      </aside>

      <section className="admin-main">
        <header className="admin-pagehead">
          <p className="admin-eyebrow admin-eyebrow--accent">Operacion editorial</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </header>

        {children}
      </section>
    </main>
  );
}
