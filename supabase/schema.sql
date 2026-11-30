-- rzzLAB signals schema
-- Jalankan di Supabase Dashboard → SQL Editor → New query → Paste & Run

-- Enable UUID extension (usually already on)
create extension if not exists "uuid-ossp";

-- Main signals table
create table if not exists public.signals (
  id uuid primary key default uuid_generate_v4(),
  symbol text not null,
  name text not null,
  direction text not null check (direction in ('LONG', 'SHORT')),
  entry numeric not null,
  stop_loss numeric not null,
  take_profit numeric[] not null default '{}',
  risk_reward numeric not null default 1,
  confidence integer not null check (confidence >= 0 and confidence <= 100),
  win_rate integer check (win_rate >= 0 and win_rate <= 100),
  timeframe text not null default '4H',
  status text not null default 'active' check (status in ('active', 'hit_tp', 'hit_sl', 'expired')),
  summary text not null default '',
  factors jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Indexes for common queries
create index if not exists signals_status_idx on public.signals (status);
create index if not exists signals_symbol_idx on public.signals (symbol);
create index if not exists signals_created_at_idx on public.signals (created_at desc);
create index if not exists signals_direction_idx on public.signals (direction);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists signals_updated_at on public.signals;
create trigger signals_updated_at
  before update on public.signals
  for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.signals enable row level security;

-- Public can READ active (and all) signals
drop policy if exists "Public read signals" on public.signals;
create policy "Public read signals"
  on public.signals
  for select
  to anon, authenticated
  using (true);

-- Only service role / authenticated with proper role can write
-- (for now we use service role key server-side or dashboard for inserts)
drop policy if exists "Service role full access" on public.signals;
create policy "Service role full access"
  on public.signals
  for all
  to service_role
  using (true)
  with check (true);

-- Optional: allow authenticated users to insert (if you later add admin login)
-- create policy "Authenticated insert" on public.signals for insert to authenticated with check (true);

comment on table public.signals is 'Trading signals for rzzLAB — multi-factor analysis';
comment on column public.signals.factors is 'Array of {key, label, bias, note, weight}';
