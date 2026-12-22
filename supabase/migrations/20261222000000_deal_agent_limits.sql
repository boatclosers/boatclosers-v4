-- Deal Agent, phase 1: limits on each "Connect your own AI" link, and a log of
-- everything a connected AI does. Server-only: RLS on, no policies.

-- Limits on a link. All optional; a link with none of them set behaves exactly
-- like the links made before this change (read-only, all of the person's deals).
alter table public.ai_links add column if not exists deal_id text;          -- only this deal (null = all my deals)
alter table public.ai_links add column if not exists price_limit numeric;   -- buyer's top price / seller's lowest price, for phase 2 offers
alter table public.ai_links add column if not exists expires_at timestamptz; -- link stops working after this (null = no end date)
alter table public.ai_links add column if not exists can_act boolean not null default false; -- phase 2 actions; false = read-only

-- Every tool call a connected AI makes.
create table if not exists public.agent_actions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  user_id uuid not null,
  link_id uuid,
  deal_id text,
  tool text not null,
  ok boolean not null default true,
  detail text
);
create index if not exists agent_actions_user_time on public.agent_actions (user_id, created_at desc);
alter table public.agent_actions enable row level security;
