-- Admin users: allow signed-in users to verify their own admin status.
-- Run this in Supabase SQL Editor if RLS is enabled on public.admin_users.

alter table public.admin_users enable row level security;

drop policy if exists "Users can verify their own admin row" on public.admin_users;

create policy "Users can verify their own admin row"
  on public.admin_users
  for select
  to authenticated
  using (
    user_id = auth.uid()
    or lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

-- Grant yourself admin access (replace with your auth user id and email):
-- insert into public.admin_users (user_id, email)
-- values ('YOUR_AUTH_USER_UUID', 'you@northsideintelligence.com');
