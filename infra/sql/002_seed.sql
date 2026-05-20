insert into roles (name, description) values
  ('superadmin', 'Control total del sistema'),
  ('editor_jefe', 'Aprueba, publica y gestiona portada'),
  ('periodista', 'Publica y actualiza coberturas'),
  ('redactor', 'Crea borradores y propone contenido'),
  ('moderador', 'Gestiona comentarios y reputacion'),
  ('comercial', 'Administra banners y patrocinados'),
  ('analista', 'Consulta metricas y reportes')
on conflict (name) do nothing;

insert into permissions (code, description) values
  ('articles:create', 'Crear noticias'),
  ('articles:edit', 'Editar noticias'),
  ('articles:approve', 'Aprobar contenido'),
  ('articles:publish', 'Publicar contenido'),
  ('alerts:send', 'Emitir alertas'),
  ('banners:manage', 'Administrar banners'),
  ('users:manage', 'Administrar usuarios y roles'),
  ('analytics:read', 'Leer reportes')
on conflict (code) do nothing;

insert into role_permissions (role_id, permission_id)
select r.id, p.id
from roles r
join permissions p
  on (
    (r.name = 'superadmin')
    or (r.name = 'editor_jefe' and p.code in ('articles:create', 'articles:edit', 'articles:approve', 'articles:publish', 'alerts:send', 'analytics:read'))
    or (r.name = 'periodista' and p.code in ('articles:create', 'articles:edit'))
    or (r.name = 'redactor' and p.code in ('articles:create', 'articles:edit'))
    or (r.name = 'moderador' and p.code in ('articles:edit'))
    or (r.name = 'comercial' and p.code in ('banners:manage', 'analytics:read'))
    or (r.name = 'analista' and p.code in ('analytics:read'))
  )
on conflict do nothing;

insert into categories (name, slug) values
  ('Politica', 'politica'),
  ('Gobierno', 'gobierno'),
  ('Obras', 'obras'),
  ('Municipios', 'municipios'),
  ('Policiales', 'policiales'),
  ('Judiciales', 'judiciales'),
  ('Economia', 'economia'),
  ('Campo', 'campo'),
  ('Turismo', 'turismo'),
  ('Cultura', 'cultura'),
  ('Educacion', 'educacion'),
  ('Salud', 'salud'),
  ('Deportes', 'deportes'),
  ('Sociedad', 'sociedad'),
  ('Transito', 'transito'),
  ('Clima', 'clima'),
  ('Servicios', 'servicios'),
  ('Agenda', 'agenda'),
  ('Opinion', 'opinion'),
  ('Ultimo momento', 'ultimo-momento')
on conflict (slug) do nothing;

insert into municipalities (name, slug, region) values
  ('San Salvador de Jujuy', 'san-salvador-de-jujuy', 'Valles'),
  ('Palpala', 'palpala', 'Valles'),
  ('Humahuaca', 'humahuaca', 'Quebrada'),
  ('Tilcara', 'tilcara', 'Quebrada'),
  ('Libertador General San Martin', 'libertador-general-san-martin', 'Ramal'),
  ('La Quiaca', 'la-quiaca', 'Puna')
on conflict (slug) do nothing;
