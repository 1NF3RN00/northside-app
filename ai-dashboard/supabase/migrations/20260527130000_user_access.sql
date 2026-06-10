-- User access requests and approval workflow.

create table if not exists public.user_access (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  user_id uuid references auth.users (id) on delete set null,
  approved boolean not null default false,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  approved_at timestamptz,
  approved_by text,
  updated_at timestamptz not null default now()
);

create index if not exists user_access_status_idx on public.user_access (status);
create index if not exists user_access_approved_idx on public.user_access (approved);

alter table public.user_access enable row level security;

drop policy if exists "Users can read own access row" on public.user_access;
create policy "Users can read own access row"
  on public.user_access
  for select
  to authenticated
  using (
    lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    or user_id = auth.uid()
  );

drop policy if exists "Admins can read user access" on public.user_access;
create policy "Admins can read user access"
  on public.user_access
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where user_id = auth.uid()
        or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

drop policy if exists "Admins can update user access" on public.user_access;
create policy "Admins can update user access"
  on public.user_access
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users
      where user_id = auth.uid()
        or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  )
  with check (
    exists (
      select 1
      from public.admin_users
      where user_id = auth.uid()
        or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );
