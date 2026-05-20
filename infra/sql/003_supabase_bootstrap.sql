create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, primary_role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    'redactor'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row
execute procedure public.handle_new_user();

comment on function public.handle_new_user() is
'Crea automaticamente el perfil publico interno cuando Supabase Auth registra un usuario nuevo.';

-- Promoción manual del primer administrador:
-- 1. Crear usuario desde Supabase Auth o desde /admin/login.
-- 2. Buscar el id del usuario en public.profiles.
-- 3. Ejecutar:
-- insert into public.user_roles (user_id, role_id)
-- select '<USER_ID>'::uuid, id
-- from public.roles
-- where name = 'superadmin'
-- on conflict do nothing;
