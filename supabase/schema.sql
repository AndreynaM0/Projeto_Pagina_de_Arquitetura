-- Execute somente em um projeto Supabase destinado ao portfólio.
create table if not exists public.portfolio_projects (
  id text primary key,
  draft jsonb not null,
  published jsonb,
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.portfolio_images (
  id uuid primary key,
  project_id text not null references public.portfolio_projects(id) on delete cascade,
  storage_path text not null unique,
  content_type text not null
);

alter table public.portfolio_projects enable row level security;
alter table public.portfolio_images enable row level security;
revoke all on public.portfolio_projects, public.portfolio_images from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-private', 'portfolio-private', false, 2500000, array['image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create or replace function public.publish_portfolio_project(project_key text)
returns text language plpgsql security definer set search_path = public as $$
declare
  current_project public.portfolio_projects%rowtype;
begin
  perform pg_advisory_xact_lock(73194831);
  select * into current_project from public.portfolio_projects where id = project_key for update;
  if not found then return 'not_found'; end if;
  if current_project.published is null and (select count(*) from public.portfolio_projects where published is not null) >= 4 then
    return 'limit';
  end if;
  if jsonb_array_length(coalesce(current_project.draft->'images', '[]'::jsonb)) < 1
     or jsonb_array_length(coalesce(current_project.draft->'images', '[]'::jsonb)) > 5 then
    return 'invalid';
  end if;
  update public.portfolio_projects set published = draft, published_at = now(), updated_at = now() where id = project_key;
  return 'ok';
end;
$$;
revoke all on function public.publish_portfolio_project(text) from public, anon, authenticated;
grant execute on function public.publish_portfolio_project(text) to service_role;
