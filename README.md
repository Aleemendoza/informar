# Informar Jujuy

Monorepo base para una plataforma de noticias e informacion provincial de Jujuy.

## Apps

- `apps/web`: sitio publico mobile-first con SSR/ISR, SEO, mapas y portada inteligente.
- `apps/admin`: panel editorial con RBAC, workflows, alertas e IA asistida.
- `apps/api`: API backend para contenido, auth, IA, analytics, notificaciones y media.

## Packages

- `packages/types`: contratos de dominio compartidos.
- `packages/ui`: componentes reutilizables de UI.
- `packages/config`: utilidades de configuracion y validacion de entorno.
- `packages/auth`: helpers RBAC y matriz inicial de permisos.
- `packages/seo`: builders de canonical, metadata y JSON-LD.
- `packages/ai`: politicas y contratos base para generacion IA auditada.
- `packages/maps`: capas y contratos geograficos compartidos.
- `packages/observability`: contratos de logs estructurados.
- `packages/supabase`: clientes browser, server y service role compartidos.
- `packages/content`: repositorios y agregados de contenido.
- `packages/eslint-config`: base compartida de lint.
- `packages/tsconfig`: tsconfig base del monorepo.

## Infra y docs

- `infra/sql`: esquema inicial, seeds y bootstrap de Supabase.
- `docs/architecture.md`: arquitectura del producto.
- `docs/api.md`: endpoints iniciales.
- `docs/rbac.md`: matriz de permisos por rol.
- `docs/backlog.md`: roadmap por fases.
- `docs/design-alignment.md`: estado de alineacion con `DESIGN.md`.
- `docs/deploy.md`: despliegue e infraestructura.
- `docs/editorial-manual.md`: guia operativa editorial.

## Inicio rapido

1. Copiar `.env.example` a `.env`.
2. Ejecutar `infra/sql/001_init.sql`, `infra/sql/002_seed.sql` y `infra/sql/003_supabase_bootstrap.sql` en Supabase SQL Editor.
3. Instalar dependencias con `pnpm install`.
4. Ejecutar `pnpm dev`.
5. Crear el primer usuario en Supabase Auth y asignarle `superadmin` en `public.user_roles`.

## Supabase

- Auth: Supabase Auth con `auth.users` como fuente de identidad.
- Perfiles editoriales: `public.profiles`.
- Permisos: `public.roles`, `public.permissions`, `public.user_roles`, `public.role_permissions`.
- Consumo publico: vistas `public.article_cards` y `public.article_detail`.
- Seguridad: Row Level Security activado en tablas editoriales principales.

## Stack elegido

- Frontend: Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion.
- Backend: NestJS, PostgreSQL/PostGIS en Supabase, Redis, BullMQ, S3/R2.
- Observabilidad: Sentry, PostHog o Plausible, logs estructurados.
- SEO: SSR/ISR, sitemap, RSS, JSON-LD, Open Graph, canonical URLs.
