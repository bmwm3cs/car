-- Run this once in the Supabase SQL editor.
create table if not exists public.votes (
  voter      text        not null,
  car_id     text        not null,
  score      smallint    not null check (score between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (voter, car_id)
);

-- The app talks to this table only from the server with the service role key,
-- so RLS stays on with no policies: the public anon key can't read or write votes.
alter table public.votes enable row level security;
