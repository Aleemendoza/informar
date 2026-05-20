# Arquitectura

## Decision principal

Se adopta un monorepo con tres aplicaciones:

- `apps/web`: consumo publico, SEO-first, ISR, mapa y lectura asistida por IA.
- `apps/admin`: operacion editorial, RBAC, workflow y monetizacion.
- `apps/api`: backend NestJS para contenido, auth, IA, notificaciones, analytics y media.

## Bounded contexts

- `identity`: usuarios, roles, permisos, 2FA y sesiones.
- `editorial`: noticias, workflows, autores, fuentes, tags y portada.
- `geo`: municipios, capas de mapa, eventos, alertas y puntos geolocalizados.
- `distribution`: SEO, RSS, sitemap, Open Graph, sharing y push.
- `growth`: banners, patrocinados, directorio comercial y analytics.
- `ai`: resumen, SEO, clasificacion, deduplicacion y asistentes de lectura.

## Criterios clave

- Mobile-first real: home de lectura rapida, payload acotado, imagen optimizada y caché agresiva.
- Contenido geolocalizado: PostGIS como fuente de verdad para mapa, filtros por municipio y cercania.
- SEO operativo: SSR/ISR por noticias y taxonomias; metadatos estructurados por entidad.
- Escalabilidad editorial: RBAC, estados claros, logs de transicion y programacion.
- Integracion IA util: la IA asiste edicion y comprension, no reemplaza criterio editorial.

## Flujos principales

1. Redactor crea borrador.
2. IA sugiere titulo, bajada, tags, categoria, SEO y resumen.
3. Editor revisa, corrige y aprueba.
4. Sistema publica, invalida caché, actualiza sitemap/RSS y dispara notificaciones segun reglas.
5. Analytics registra trafico, lectura, shares y rendimiento por seccion/municipio.

## Infraestructura objetivo

- Frontend: Vercel o Cloudflare Pages.
- API: Railway, Fly.io o VPS Dockerizado.
- PostgreSQL/PostGIS: Neon, Supabase o RDS.
- Redis: Upstash o Redis administrado.
- Storage: Cloudflare R2 o S3.
- CDN/WAF: Cloudflare.

