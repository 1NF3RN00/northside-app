-- Persist voice training samples on the business profile.

alter table public.businesses
  add column if not exists tone_memory jsonb not null default '[]'::jsonb;

comment on column public.businesses.tone_memory is
  'Archived writing samples used for voice/tone training.';
