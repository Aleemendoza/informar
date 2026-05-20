# Deploy

## Variables de entorno

Usar `.env.example` como base. Separar secretos por entorno y no compartir llaves entre apps.

## Desarrollo local

1. Crear proyecto Supabase.
2. Ejecutar `infra/sql/001_init.sql`, `infra/sql/002_seed.sql` y `infra/sql/003_supabase_bootstrap.sql`.
3. Configurar `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY`.
4. Configurar bucket S3 o R2.
5. Ejecutar `pnpm install`.
6. Ejecutar `pnpm dev`.

## Produccion

- `apps/web` y `apps/admin`: build independiente, cache edge, compresion y assets fingerprinted.
- `apps/api`: contenedor con healthcheck, logs JSON y workers BullMQ en proceso separado.
- Base de datos: Supabase Postgres con backups automaticos habilitados, alertas de storage y rotacion de credenciales.
- Cloudflare: WAF, rate limiting, cache rules para imagenes y paginas ISR.
- Observabilidad: Sentry para errores, PostHog/Plausible para producto, Grafana para infraestructura.

## Checklist minimo

- HTTPS estricto.
- CORS limitado.
- Rotacion de secretos.
- Backups de Supabase verificados.
- Sitemaps y RSS accesibles.
- Alertas de uptime para web, admin y API.
- Primer `superadmin` asignado y login validado.
