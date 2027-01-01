-- BE SYSTEM · cuentas por empresa (BeGrow Team)
-- Cada empresa entra con su usuario y contraseña y solo ve sus datos.
-- Las contraseñas las guarda Supabase Auth cifradas (bcrypt): nadie las puede leer.
-- Se puede correr varias veces sin dañar nada.

create table if not exists public.be_empresas (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null check (slug ~ '^[a-z0-9-]{2,40}$'),
  nombre text not null,
  creado timestamptz not null default now()
);

-- Quién entra a qué empresa
create table if not exists public.be_miembros (
  user_id uuid not null references auth.users(id) on delete cascade,
  empresa_id uuid not null references public.be_empresas(id) on delete cascade,
  rol text not null default 'dueno' check (rol in ('dueno','equipo')),
  primary key (user_id, empresa_id)
);

-- Administradores de BeGrow: entran a todas las empresas
create table if not exists public.be_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

-- Datos del sistema de cada empresa (una fila por llave del sistema)
create table if not exists public.be_datos (
  empresa_id uuid not null references public.be_empresas(id) on delete cascade,
  clave text not null check (char_length(clave) between 1 and 80),
  valor text check (valor is null or octet_length(valor) <= 4000000),
  actualizado timestamptz not null default now(),
  por uuid default auth.uid(),
  primary key (empresa_id, clave)
);

create or replace function public.be_es_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.be_admins a where a.user_id = (select auth.uid()))
$$;

create or replace function public.be_puede(eid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.be_miembros m where m.user_id = (select auth.uid()) and m.empresa_id = eid)
      or exists (select 1 from public.be_admins a where a.user_id = (select auth.uid()))
$$;

create or replace function public.be_sello() returns trigger
language plpgsql set search_path = '' as $$
begin new.actualizado := now(); new.por := auth.uid(); return new; end $$;

drop trigger if exists be_datos_sello on public.be_datos;
create trigger be_datos_sello before insert or update on public.be_datos
  for each row execute function public.be_sello();

alter table public.be_empresas enable row level security;
alter table public.be_miembros enable row level security;
alter table public.be_admins   enable row level security;
alter table public.be_datos    enable row level security;

revoke all on public.be_empresas, public.be_miembros, public.be_admins, public.be_datos from anon;
revoke all on public.be_empresas, public.be_miembros, public.be_admins, public.be_datos from authenticated;
grant select on public.be_empresas, public.be_miembros to authenticated;
grant select, insert, update, delete on public.be_datos to authenticated;
revoke execute on function public.be_es_admin(), public.be_puede(uuid) from public, anon;
grant execute on function public.be_es_admin(), public.be_puede(uuid) to authenticated;

drop policy if exists be_empresas_ver on public.be_empresas;
create policy be_empresas_ver on public.be_empresas for select to authenticated
  using (public.be_puede(id));

drop policy if exists be_miembros_ver on public.be_miembros;
create policy be_miembros_ver on public.be_miembros for select to authenticated
  using (user_id = (select auth.uid()) or public.be_es_admin());

drop policy if exists be_datos_todo on public.be_datos;
create policy be_datos_todo on public.be_datos for all to authenticated
  using (public.be_puede(empresa_id)) with check (public.be_puede(empresa_id));
-- be_admins no tiene políticas: nadie la lee ni la cambia desde la página.

-- La llave secreta del servidor (solo BeGrow) administra empresas y miembros.
grant select, insert, update, delete on public.be_empresas, public.be_miembros, public.be_admins, public.be_datos to service_role;
