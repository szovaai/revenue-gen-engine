create type public.app_role as enum ('admin','user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (user_id = (select auth.uid()));
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.preview_requests (
  id uuid primary key default gen_random_uuid(),
  access_token text not null unique default encode(gen_random_bytes(24),'hex'),
  business_name text not null,
  existing_website text,
  industry text not null,
  service_area text,
  contact_name text not null,
  email text not null,
  phone text not null,
  design_preferences text,
  status text not null default 'new',
  preview_url text,
  regular_price_cad integer not null default 1000,
  offer_price_cad integer not null default 500,
  offer_expires_at timestamptz,
  purchased_at timestamptz,
  stripe_session_id text,
  production_status text not null default 'not_started',
  growth_operator_interest boolean not null default false,
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index preview_requests_created_idx on public.preview_requests (created_at desc);
grant select, update, delete on public.preview_requests to authenticated;
grant all on public.preview_requests to service_role;
alter table public.preview_requests enable row level security;
create policy "Admins read previews" on public.preview_requests for select to authenticated using ((select public.has_role((select auth.uid()),'admin')));
create policy "Admins update previews" on public.preview_requests for update to authenticated using ((select public.has_role((select auth.uid()),'admin'))) with check ((select public.has_role((select auth.uid()),'admin')));
create policy "Admins delete previews" on public.preview_requests for delete to authenticated using ((select public.has_role((select auth.uid()),'admin')));

create or replace function public.preview_requests_guard()
returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  if new.offer_price_cad < 1 or new.regular_price_cad < new.offer_price_cad then
    raise exception 'Offer price must be at least $1 and not above the regular price';
  end if;
  -- Start the 24h offer once when the preview first becomes ready; never reset it.
  if new.status = 'ready' and new.offer_expires_at is null then
    new.offer_expires_at := now() + interval '24 hours';
  end if;
  if tg_op = 'UPDATE' and old.offer_expires_at is not null then
    new.offer_expires_at := old.offer_expires_at;
  end if;
  return new;
end $$;
create trigger preview_requests_guard before insert or update on public.preview_requests for each row execute function public.preview_requests_guard();