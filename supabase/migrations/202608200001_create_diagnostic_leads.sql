create extension if not exists pgcrypto with schema extensions;
create extension if not exists pg_cron with schema extensions;

create table if not exists public.diagnostic_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 30),
  phone text not null check (phone ~ '^0[0-9]{9,10}$'),
  audience text not null check (audience in ('owner', 'trainer')),
  total_score integer not null check (total_score between 0 and 100),
  category_scores jsonb not null,
  weakest_category text not null check (weakest_category in ('acquisition', 'content', 'conversion', 'crm', 'retention')),
  answers jsonb not null,
  required_consent boolean not null check (required_consent = true),
  marketing_consent boolean not null default false,
  consent_version text not null,
  consented_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '1 year')
);

alter table public.diagnostic_leads enable row level security;
revoke all on table public.diagnostic_leads from anon, authenticated;
grant insert, select, update, delete on table public.diagnostic_leads to service_role;
create index if not exists diagnostic_leads_expires_at_idx on public.diagnostic_leads (expires_at);

create or replace function public.delete_expired_diagnostic_leads()
returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  deleted_count integer;
begin
  delete from public.diagnostic_leads where expires_at <= now();
  get diagnostics deleted_count = row_count;
  return deleted_count;
end;
$$;

revoke all on function public.delete_expired_diagnostic_leads() from public, anon, authenticated;
grant execute on function public.delete_expired_diagnostic_leads() to service_role;

select cron.schedule(
  'delete-expired-diagnostic-leads',
  '15 3 * * *',
  $$select public.delete_expired_diagnostic_leads();$$
)
where not exists (
  select 1 from cron.job where jobname = 'delete-expired-diagnostic-leads'
);
