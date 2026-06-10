-- Persist structured voice/style analysis profile.

alter table public.businesses
  add column if not exists style_profile jsonb;

comment on column public.businesses.style_profile is
  'Structured voice style profile with metrics, inference, and email generation rules.';
