-- PayAPI, in its own schema: the Supabase project is shared by the portfolio's apps.
create schema if not exists payapi;
grant usage on schema payapi to anon, authenticated, service_role;

create table payapi.accounts (
  user_id uuid primary key references auth.users on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'basic', 'premium')),
  created_at timestamptz not null default now()
);

create table payapi.keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  -- What is shown of it, and what it is checked against. The key itself is not kept anywhere.
  hint text not null,
  hash text not null unique,
  created_at timestamptz not null default now(),
  used_at timestamptz,
  revoked_at timestamptz
);
create index keys_owner on payapi.keys (user_id, created_at desc);

create table payapi.calls (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  key_id uuid not null references payapi.keys on delete cascade,
  product text not null,
  status smallint not null,
  at timestamptz not null default now()
);
create index calls_owner on payapi.calls (user_id, at desc);
create index calls_key on payapi.calls (key_id);

create table payapi.demos (
  email text primary key check (char_length(email) <= 120),
  at timestamptz not null default now()
);

create table payapi.help_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  email text not null check (char_length(email) between 3 and 120),
  company text not null check (char_length(company) <= 80),
  title text not null check (char_length(title) <= 80),
  message text not null check (char_length(message) between 1 and 2000),
  wants_news boolean not null default false,
  at timestamptz not null default now()
);

alter table payapi.accounts enable row level security;
alter table payapi.keys enable row level security;
alter table payapi.calls enable row level security;
alter table payapi.demos enable row level security;
alter table payapi.help_requests enable row level security;

create policy "own account" on payapi.accounts for select to authenticated using (user_id = (select auth.uid()));
create policy "own keys" on payapi.keys for select to authenticated using (user_id = (select auth.uid()));
create policy "own calls" on payapi.calls for select to authenticated using (user_id = (select auth.uid()));
grant select on payapi.accounts, payapi.calls to authenticated;
-- Everything about a key but its hash.
grant select (id, user_id, name, hint, created_at, used_at, revoked_at) on payapi.keys to authenticated;

-- The products of each plan, as the pricing page has them.
create function payapi.products_of(p_plan text) returns text[] language sql immutable set search_path = '' as $$
  select case p_plan
    when 'free' then array['transactions', 'auth', 'identity']
    when 'basic' then array['transactions', 'auth', 'identity', 'investments', 'assets']
    else array['transactions', 'auth', 'identity', 'investments', 'assets', 'liabilities', 'income']
  end
$$;

create function payapi.choose_plan(p_plan text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null then raise exception 'signed out' using errcode = '42501'; end if;
  insert into payapi.accounts (user_id, plan) values ((select auth.uid()), p_plan)
  on conflict (user_id) do update set plan = excluded.plan;
end $$;

-- Makes a key and says it, this once.
create function payapi.create_key(p_name text) returns text language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := (select auth.uid());
  v_key text := 'test_' || replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
begin
  if v_user is null then raise exception 'signed out' using errcode = '42501'; end if;
  insert into payapi.accounts (user_id) values (v_user) on conflict do nothing;
  perform 1 from payapi.accounts where user_id = v_user for update;
  if (select count(*) from payapi.keys where user_id = v_user and revoked_at is null) >= 5 then
    raise exception 'too many keys' using errcode = 'P0001';
  end if;
  insert into payapi.keys (user_id, name, hint, hash)
  values (v_user, btrim(p_name), 'test_…' || right(v_key, 4), encode(sha256(v_key::bytea), 'hex'));
  return v_key;
end $$;

create function payapi.revoke_key(p_id uuid) returns void language sql security definer set search_path = '' as $$
  update payapi.keys set revoked_at = now() where id = p_id and user_id = (select auth.uid()) and revoked_at is null
$$;

-- What a request to the API is allowed, and a note of it. Called with a key, by whoever has one.
create function payapi.call_api(p_key text, p_product text) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_key payapi.keys;
  v_plan text;
  v_used integer;
  v_status smallint := 200;
begin
  select * into v_key from payapi.keys where hash = encode(sha256(p_key::bytea), 'hex') and revoked_at is null;
  if v_key.id is null then return jsonb_build_object('status', 401); end if;
  -- One at a time for an account, so that two at once can't both be the hundredth.
  select plan into v_plan from payapi.accounts where user_id = v_key.user_id for update;
  select count(*) into v_used from payapi.calls
  where user_id = v_key.user_id and status = 200 and at >= date_trunc('month', now());
  if not p_product = any (payapi.products_of(v_plan)) then v_status := 403;
  elsif v_plan = 'free' and v_used >= 100 then v_status := 429;
  end if;
  -- The refusals of somebody who doesn't stop are not all worth a row.
  if v_status = 200 or (select count(*) from payapi.calls where user_id = v_key.user_id and status <> 200 and at > now() - interval '1 hour') < 50 then
    insert into payapi.calls (user_id, key_id, product, status) values (v_key.user_id, v_key.id, p_product, v_status);
    update payapi.keys set used_at = now() where id = v_key.id;
  end if;
  return jsonb_build_object('status', v_status, 'plan', v_plan, 'used', v_used + case when v_status = 200 then 1 else 0 end);
end $$;

-- The last fourteen days, day by day.
create function payapi.usage() returns table (day date, ok bigint, refused bigint) language sql stable security definer set search_path = '' as $$
  select d::date, count(c.id) filter (where c.status = 200), count(c.id) filter (where c.status <> 200)
  from generate_series((now() at time zone 'utc')::date - 13, (now() at time zone 'utc')::date, interval '1 day') d
  left join payapi.calls c on c.user_id = (select auth.uid()) and (c.at at time zone 'utc')::date = d::date
  group by d order by d
$$;

create function payapi.used_this_month() returns bigint language sql stable security definer set search_path = '' as $$
  select count(*) from payapi.calls where user_id = (select auth.uid()) and status = 200 and at >= date_trunc('month', now())
$$;

create function payapi.request_demo(p_email text) returns void language sql security definer set search_path = '' as $$
  insert into payapi.demos (email) values (lower(btrim(p_email))) on conflict do nothing
$$;

create function payapi.ask_for_help(p_name text, p_email text, p_company text, p_title text, p_message text, p_news boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from payapi.help_requests where email = lower(p_email) and at > now() - interval '1 day') >= 5 then
    raise exception 'too many' using errcode = 'P0001';
  end if;
  insert into payapi.help_requests (name, email, company, title, message, wants_news)
  values (p_name, lower(p_email), p_company, p_title, p_message, p_news);
end $$;

revoke execute on all functions in schema payapi from public;
grant execute on function payapi.request_demo, payapi.ask_for_help, payapi.call_api to anon, authenticated;
grant execute on function payapi.choose_plan, payapi.create_key, payapi.revoke_key, payapi.usage, payapi.used_this_month to authenticated;
