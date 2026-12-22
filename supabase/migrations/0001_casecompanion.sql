-- CaseCompanion schema. Run once in the Supabase SQL editor.
-- Every object is prefixed cc_ so it cannot collide with existing tables.

create table if not exists public.cc_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  firm_name text not null default '',
  phone text not null default '',
  intake_slug text not null unique default replace(gen_random_uuid()::text, '-', ''),
  intake_enabled boolean not null default false,
  created_at timestamptz not null default now()
);

-- Written only by the payment webhook (service role) or an administrator.
create table if not exists public.cc_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null check (plan in ('solo','practice','firm')),
  status text not null default 'active',
  current_period_end timestamptz,
  stripe_customer_id text,
  stripe_subscription_id text,
  updated_at timestamptz not null default now()
);

create table if not exists public.cc_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  created_at timestamptz not null default now()
);
create index if not exists cc_usage_user_idx on public.cc_usage_events(user_id, created_at);

create table if not exists public.cc_leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null default '',
  phone text not null default '',
  case_type text not null default 'Personal injury',
  incident_date date,
  description text not null default '',
  source text not null default 'manual',
  status text not null default 'new' check (status in ('new','reviewing','accepted','declined')),
  score int check (score between 0 and 100),
  assessment jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.cc_cases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  client_name text not null,
  case_type text not null default 'Personal injury',
  stage text not null default 'intake' check (stage in ('intake','treatment','demand','negotiation','litigation','settled','closed')),
  incident_date date,
  opposing_party text not null default '',
  insurer text not null default '',
  claim_number text not null default '',
  description text not null default '',
  created_at timestamptz not null default now(),
  unique (id, user_id)
);

create table if not exists public.cc_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  case_id uuid not null,
  name text not null,
  path text not null,
  mime_type text not null,
  size_bytes bigint not null,
  summary text,
  created_at timestamptz not null default now(),
  foreign key (case_id, user_id) references public.cc_cases(id, user_id) on delete cascade,
  check (path like user_id::text || '/%')
);

create table if not exists public.cc_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  case_id uuid not null,
  event_date date not null,
  provider text not null default '',
  title text not null,
  details text not null default '',
  source_document text not null default '',
  created_at timestamptz not null default now(),
  foreign key (case_id, user_id) references public.cc_cases(id, user_id) on delete cascade
);

create table if not exists public.cc_damages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  case_id uuid not null,
  category text not null,
  description text not null default '',
  amount_cents bigint not null check (amount_cents >= 0),
  created_at timestamptz not null default now(),
  foreign key (case_id, user_id) references public.cc_cases(id, user_id) on delete cascade
);

create table if not exists public.cc_drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  case_id uuid not null,
  kind text not null,
  title text not null,
  body text not null,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  foreign key (case_id, user_id) references public.cc_cases(id, user_id) on delete cascade
);

create table if not exists public.cc_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  case_id uuid not null,
  role text not null check (role in ('user','assistant')),
  content text not null,
  created_at timestamptz not null default now(),
  foreign key (case_id, user_id) references public.cc_cases(id, user_id) on delete cascade
);

create table if not exists public.cc_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  case_id uuid not null,
  channel text not null default 'note',
  contact text not null default '',
  body text not null,
  created_at timestamptz not null default now(),
  foreign key (case_id, user_id) references public.cc_cases(id, user_id) on delete cascade
);

create table if not exists public.cc_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  case_id uuid,
  title text not null,
  due_date date,
  done boolean not null default false,
  created_at timestamptz not null default now(),
  foreign key (case_id, user_id) references public.cc_cases(id, user_id) on delete cascade
);

create table if not exists public.cc_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  message text not null,
  href text not null default '',
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row level security: each user sees only their own rows.
do $$
declare t text;
begin
  foreach t in array array['cc_leads','cc_cases','cc_documents','cc_events','cc_damages','cc_drafts','cc_messages','cc_notes','cc_tasks','cc_notifications'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists own_rows on public.%I', t);
    execute format('create policy own_rows on public.%I for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;

alter table public.cc_profiles enable row level security;
drop policy if exists own_profile on public.cc_profiles;
create policy own_profile on public.cc_profiles for all to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
revoke all on public.cc_profiles from anon;
grant select, insert, update on public.cc_profiles to authenticated;

-- Subscriptions and usage are read-only for users.
alter table public.cc_subscriptions enable row level security;
alter table public.cc_usage_events enable row level security;
drop policy if exists read_own on public.cc_subscriptions;
drop policy if exists read_own on public.cc_usage_events;
create policy read_own on public.cc_subscriptions for select to authenticated using (user_id = (select auth.uid()));
create policy read_own on public.cc_usage_events for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.cc_subscriptions, public.cc_usage_events from anon, authenticated;
grant select on public.cc_subscriptions, public.cc_usage_events to authenticated;
grant all on public.cc_profiles, public.cc_subscriptions, public.cc_usage_events, public.cc_leads, public.cc_cases, public.cc_documents, public.cc_events, public.cc_damages, public.cc_drafts, public.cc_messages, public.cc_notes, public.cc_tasks, public.cc_notifications to service_role;

-- Atomically check the plan allowance and record one AI credit.
create or replace function public.cc_consume_credit(p_kind text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  sub public.cc_subscriptions%rowtype;
  lim int; used int; ev uuid;
  since timestamptz := '-infinity';
begin
  if uid is null then raise exception 'not authenticated'; end if;
  perform pg_advisory_xact_lock(hashtext(uid::text));
  select * into sub from public.cc_subscriptions where user_id = uid;
  if sub.user_id is not null and sub.status in ('active','trialing')
     and (sub.current_period_end is null or sub.current_period_end > now()) then
    lim := case sub.plan when 'solo' then 150 when 'practice' then 500 else 1500 end;
    since := date_trunc('month', now());
  else
    lim := 10; -- free trial, lifetime
  end if;
  select count(*) into used from public.cc_usage_events where user_id = uid and created_at >= since;
  if used >= lim then return jsonb_build_object('ok', false, 'used', used, 'limit', lim); end if;
  insert into public.cc_usage_events(user_id, kind) values (uid, left(p_kind, 40)) returning id into ev;
  return jsonb_build_object('ok', true, 'used', used + 1, 'limit', lim, 'id', ev);
end $$;
revoke all on function public.cc_consume_credit(text) from public, anon;
grant execute on function public.cc_consume_credit(text) to authenticated;

-- Public intake form: anonymous visitors can submit, never read.
create or replace function public.cc_intake_firm(p_slug text)
returns text language sql stable security definer set search_path = '' as $$
  select coalesce(nullif(firm_name,''), nullif(full_name,''), 'our office')
  from public.cc_profiles where intake_slug = p_slug and intake_enabled
$$;

create or replace function public.cc_submit_intake(
  p_slug text, p_name text, p_email text, p_phone text,
  p_case_type text, p_incident date, p_description text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare owner uuid; lead uuid;
begin
  select id into owner from public.cc_profiles where intake_slug = p_slug and intake_enabled;
  if owner is null or coalesce(trim(p_name),'') = '' then return false; end if;
  perform pg_advisory_xact_lock(hashtext('intake' || owner::text));
  if (select count(*) from public.cc_leads where user_id = owner and source = 'web form'
      and created_at > now() - interval '1 hour') >= 30 then return false; end if;
  insert into public.cc_leads(user_id, full_name, email, phone, case_type, incident_date, description, source)
  values (owner, left(p_name,120), left(coalesce(p_email,''),200), left(coalesce(p_phone,''),40),
          left(coalesce(p_case_type,'Other'),60), p_incident, left(coalesce(p_description,''),5000), 'web form')
  returning id into lead;
  insert into public.cc_notifications(user_id, message, href)
  values (owner, 'New web intake from ' || left(p_name,120), '/intake/' || lead);
  return true;
end $$;
grant execute on function public.cc_intake_firm(text) to anon, authenticated;
grant execute on function public.cc_submit_intake(text,text,text,text,text,date,text) to anon, authenticated;

-- Private document storage, one folder per user.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cc-documents','cc-documents', false, 10485760, array['application/pdf','text/plain','image/png','image/jpeg'])
on conflict (id) do nothing;
drop policy if exists cc_docs_own on storage.objects;
create policy cc_docs_own on storage.objects for all to authenticated
  using (bucket_id = 'cc-documents' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'cc-documents' and (storage.foldername(name))[1] = (select auth.uid())::text);
