-- Admin registry: users allowed to access the admin console.
-- Primary key is auth user id; email supports lookup when user_id is unset.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null
);

create unique index if not exists admin_users_email_unique_idx
  on public.admin_users (lower(email));
