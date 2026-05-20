"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Buscar", href: "/buscar" },
  { label: "Alertas", href: "/alertas" },
  { label: "Politica", href: "/categorias/politica" },
  { label: "Economia", href: "/categorias/economia" },
  { label: "Cultura", href: "/categorias/cultura" },
  { label: "Deportes", href: "/categorias/deportes" },
  { label: "Videos", href: "/videos" },
  { label: "Informes", href: "/informes" },
  { label: "Editorial", href: "/editorial" }
];

const navIcons: Record<string, string> = {
  Inicio: "⌂",
  Buscar: "⌕",
  Alertas: "◉",
  Politica: "◌",
  Economia: "△",
  Cultura: "✦",
  Deportes: "◐",
  Videos: "▶",
  Informes: "▣",
  Editorial: "✎"
};

const mobileGroups = [
  {
    title: "Portada",
    links: navLinks.slice(0, 3)
  },
  {
    title: "Secciones",
    links: navLinks.slice(3, 7)
  },
  {
    title: "Especiales",
    links: navLinks.slice(7)
  }
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const adminHref = process.env.NEXT_PUBLIC_ADMIN_URL ?? "/login";

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <div>
          <p className="kicker">Jujuy en tiempo real</p>
          <div className="brand-row">
            <Link href="/" className="brand-mark brand-mark--link" onClick={closeMenu}>
              Informar
            </Link>
            <span className="brand-tag">El diario digital para seguir Jujuy con claridad, ritmo y criterio editorial.</span>
          </div>
        </div>

        <nav className="topnav" aria-label="Secciones principales">
          {navLinks.slice(0, 6).map((item) => (
            <Link key={item.label} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="topbar__actions">
          <Link href={adminHref} className="topbar-login">
            Ingresar
          </Link>
          <button
            type="button"
            className={isOpen ? "mobile-menu-button mobile-menu-button--open" : "mobile-menu-button"}
            aria-label={isOpen ? "Cerrar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={isOpen ? "mobile-drawer-shell mobile-drawer-shell--open" : "mobile-drawer-shell"}>
        <button
          type="button"
          aria-label="Cerrar menu"
          className="mobile-drawer-overlay"
          onClick={closeMenu}
        />

        <div className={isOpen ? "mobile-drawer mobile-drawer--open" : "mobile-drawer"} id="mobile-navigation">
          <div className="container mobile-drawer__inner">
            <div className="mobile-drawer__header">
              <div className="mobile-drawer__titlebar">
                <p className="kicker">Menu</p>
                <button type="button" className="mobile-drawer__close" onClick={closeMenu} aria-label="Cerrar menu">
                  <span>×</span>
                </button>
              </div>
              <Link href="/" className="mobile-drawer__brand" onClick={closeMenu}>
                Informar
              </Link>
            </div>

            <div className="mobile-drawer__actions">
              <Link href={adminHref} className="topbar-login topbar-login--mobile" onClick={closeMenu}>
                Ingresar
              </Link>
            </div>

            <div className="mobile-nav-groups">
              {mobileGroups.map((group) => (
                <section key={group.title} className="mobile-nav-group">
                  <p className="mobile-nav-group__title">{group.title}</p>
                  <nav className="mobile-nav" aria-label={group.title}>
                    {group.links.map((item) => (
                      <Link key={item.label} href={item.href} className="mobile-nav__link" onClick={closeMenu}>
                        <span className="mobile-nav__lead">
                          <span className="mobile-nav__icon" aria-hidden="true">
                            {navIcons[item.label] ?? "•"}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <small>›</small>
                      </Link>
                    ))}
                  </nav>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
