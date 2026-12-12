create table public.builds (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  parts text[] not null,
  total integer not null,
  created_at timestamptz not null default now()
);
create index on public.builds (user_id);
-- RLS fără politici: browserul nu are acces direct, doar backend-ul (cheia secretă)
alter table public.builds enable row level security;
grant select, insert, delete on public.builds to service_role;
