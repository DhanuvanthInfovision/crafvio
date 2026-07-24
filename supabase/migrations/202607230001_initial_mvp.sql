create extension if not exists pgcrypto;

create type public.job_status as enum (
  'queued', 'processing', 'completed', 'failed', 'cancelled'
);

create type public.credit_transaction_type as enum (
  'grant', 'purchase', 'reservation', 'capture', 'refund', 'adjustment'
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  plan text not null default 'free',
  credit_balance_cache integer not null default 0 check (credit_balance_cache >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  anonymous_key text,
  idempotency_key text not null,
  tool text not null check (
    tool in (
      'background-remover',
      'background-changer',
      'image-upscaler',
      'image-enhancer',
      'face-enhancer',
      'object-remover',
      'ai-image-generator',
      'old-photo-restoration',
      'product-background-generator',
      'image-to-video',
      'text-to-video',
      'video-to-video',
      'video-enhancer',
      'video-background-remover',
      'automatic-subtitles',
      'noise-remover',
      'speech-to-text'
    )
  ),
  provider text not null,
  model text not null,
  status public.job_status not null default 'queued',
  input_key text,
  output_key text,
  input jsonb not null default '{}'::jsonb,
  result jsonb,
  reserved_credits integer not null default 0 check (reserved_credits >= 0),
  charged_credits integer not null default 0 check (charged_credits >= 0),
  provider_cost_usd numeric(12, 6),
  provider_job_id text,
  error_code text,
  error_message text,
  correlation_id text not null,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (user_id is not null or anonymous_key is not null)
);

create unique index jobs_user_idempotency_idx
  on public.jobs(user_id, idempotency_key)
  where user_id is not null;
create unique index jobs_anon_idempotency_idx
  on public.jobs(anonymous_key, idempotency_key)
  where anonymous_key is not null;
create index jobs_user_created_idx on public.jobs(user_id, created_at desc);
create index jobs_status_idx on public.jobs(status);

create table public.credit_transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  job_id uuid references public.jobs(id) on delete set null,
  idempotency_key text not null,
  amount integer not null,
  type public.credit_transaction_type not null,
  description text not null,
  balance_after integer not null check (balance_after >= 0),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, idempotency_key)
);

create index credit_transactions_user_created_idx
  on public.credit_transactions(user_id, created_at desc);

create table public.job_events (
  id bigint generated always as identity primary key,
  job_id uuid not null references public.jobs(id) on delete cascade,
  status public.job_status not null,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index job_events_job_created_idx
  on public.job_events(job_id, created_at);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider_order_id text not null unique,
  provider_payment_id text unique,
  amount_paise integer not null check (amount_paise > 0),
  currency text not null default 'INR',
  status text not null default 'created',
  credits_added integer not null check (credits_added > 0),
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  fulfilled_at timestamptz
);

create table public.model_configs (
  id uuid primary key default gen_random_uuid(),
  tool text not null,
  provider text not null,
  model_id text not null,
  quality_tier text not null,
  credit_cost integer not null check (credit_cost >= 0),
  estimated_cost_formula jsonb not null default '{}'::jsonb,
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  unique (tool, quality_tier, provider)
);

create table public.usage_limits (
  scope text primary key,
  anonymous_daily_limit integer not null default 1,
  user_daily_limit integer not null default 20,
  max_file_size_bytes integer not null,
  global_daily_budget_usd numeric(12, 2) not null,
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, credit_balance_cache)
  values (new.id, coalesce(new.email, ''), 5);

  insert into public.credit_transactions (
    user_id, idempotency_key, amount, type, description, balance_after
  ) values (
    new.id, 'signup-grant', 5, 'grant', 'Introductory credit grant', 5
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.reserve_job_credits(
  p_user_id uuid,
  p_job_id uuid,
  p_amount integer,
  p_idempotency_key text
)
returns integer
language plpgsql
security definer set search_path = public
as $$
declare
  current_balance integer;
begin
  if p_amount <= 0 then
    raise exception 'Reservation amount must be positive';
  end if;

  select credit_balance_cache into current_balance
  from public.profiles
  where id = p_user_id
  for update;

  if current_balance is null then
    raise exception 'Profile not found';
  end if;

  if exists (
    select 1 from public.credit_transactions
    where user_id = p_user_id and idempotency_key = p_idempotency_key
  ) then
    return current_balance;
  end if;

  if current_balance < p_amount then
    raise exception 'Insufficient credits';
  end if;

  current_balance := current_balance - p_amount;

  update public.profiles
    set credit_balance_cache = current_balance, updated_at = now()
    where id = p_user_id;

  update public.jobs
    set reserved_credits = p_amount, updated_at = now()
    where id = p_job_id and user_id = p_user_id;

  insert into public.credit_transactions (
    user_id, job_id, idempotency_key, amount, type, description, balance_after
  ) values (
    p_user_id, p_job_id, p_idempotency_key, -p_amount,
    'reservation', 'Credits reserved for job', current_balance
  );

  return current_balance;
end;
$$;

create or replace function public.capture_job_credits(
  p_user_id uuid,
  p_job_id uuid,
  p_idempotency_key text
)
returns integer
language plpgsql
security definer set search_path = public
as $$
declare
  reserved integer;
  current_balance integer;
begin
  select reserved_credits into reserved
  from public.jobs
  where id = p_job_id and user_id = p_user_id
  for update;

  if reserved is null then raise exception 'Job not found'; end if;

  select credit_balance_cache into current_balance
  from public.profiles where id = p_user_id;

  if exists (
    select 1 from public.credit_transactions
    where user_id = p_user_id and idempotency_key = p_idempotency_key
  ) then
    return current_balance;
  end if;

  update public.jobs
    set reserved_credits = 0,
        charged_credits = reserved,
        status = 'completed',
        completed_at = now(),
        updated_at = now()
    where id = p_job_id;

  insert into public.credit_transactions (
    user_id, job_id, idempotency_key, amount, type, description, balance_after
  ) values (
    p_user_id, p_job_id, p_idempotency_key, 0,
    'capture', 'Credit reservation captured', current_balance
  );

  return current_balance;
end;
$$;

create or replace function public.refund_job_credits(
  p_user_id uuid,
  p_job_id uuid,
  p_idempotency_key text,
  p_reason text
)
returns integer
language plpgsql
security definer set search_path = public
as $$
declare
  reserved integer;
  current_balance integer;
begin
  select reserved_credits into reserved
  from public.jobs
  where id = p_job_id and user_id = p_user_id
  for update;

  if reserved is null then raise exception 'Job not found'; end if;

  select credit_balance_cache into current_balance
  from public.profiles where id = p_user_id for update;

  if exists (
    select 1 from public.credit_transactions
    where user_id = p_user_id and idempotency_key = p_idempotency_key
  ) then
    return current_balance;
  end if;

  if reserved = 0 then return current_balance; end if;
  current_balance := current_balance + reserved;

  update public.profiles
    set credit_balance_cache = current_balance, updated_at = now()
    where id = p_user_id;

  update public.jobs
    set reserved_credits = 0,
        charged_credits = 0,
        status = 'failed',
        error_message = p_reason,
        completed_at = now(),
        updated_at = now()
    where id = p_job_id;

  insert into public.credit_transactions (
    user_id, job_id, idempotency_key, amount, type, description, balance_after
  ) values (
    p_user_id, p_job_id, p_idempotency_key, reserved,
    'refund', p_reason, current_balance
  );

  return current_balance;
end;
$$;

create or replace function public.prevent_ledger_mutation()
returns trigger language plpgsql as $$
begin
  raise exception 'Credit transactions are immutable';
end;
$$;

create trigger credit_transactions_no_update
  before update or delete on public.credit_transactions
  for each row execute procedure public.prevent_ledger_mutation();

alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.credit_transactions enable row level security;
alter table public.job_events enable row level security;
alter table public.payments enable row level security;
alter table public.model_configs enable row level security;
alter table public.usage_limits enable row level security;

create policy "Users can read own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can read own jobs"
  on public.jobs for select using (auth.uid() = user_id);
create policy "Users can read own credit transactions"
  on public.credit_transactions for select using (auth.uid() = user_id);
create policy "Users can read own payments"
  on public.payments for select using (auth.uid() = user_id);
create policy "Users can read own job events"
  on public.job_events for select using (
    exists (
      select 1 from public.jobs
      where jobs.id = job_events.job_id and jobs.user_id = auth.uid()
    )
  );

revoke all on function public.reserve_job_credits(uuid, uuid, integer, text) from public;
revoke all on function public.capture_job_credits(uuid, uuid, text) from public;
revoke all on function public.refund_job_credits(uuid, uuid, text, text) from public;
