-- Job applications and the history of their status changes.
-- Row level security makes every user see and change only their own rows.

create type public.application_status as enum (
  'saved', 'applied', 'interview', 'offer', 'rejected'
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  company text not null check (char_length(btrim(company)) between 1 and 120),
  job_title text not null check (char_length(btrim(job_title)) between 1 and 120),
  status public.application_status not null default 'saved',
  -- Order inside a board column. Decimals let a card go between two others
  -- without renumbering the rest.
  sort_order double precision not null default 0,
  job_url text check (job_url ~* '^https?://'),
  location text,
  salary text,
  notes text,
  applied_on date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index applications_board_idx
  on public.applications (user_id, status, sort_order);

create table public.status_changes (
  id bigint generated always as identity primary key,
  application_id uuid not null references public.applications (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  from_status public.application_status, -- null when the application is created
  to_status public.application_status not null,
  changed_at timestamptz not null default now()
);

create index status_changes_application_idx
  on public.status_changes (application_id, changed_at);
create index status_changes_user_idx
  on public.status_changes (user_id, changed_at);

-- Triggers ------------------------------------------------------------------

create function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger applications_set_updated_at
  before update on public.applications
  for each row execute function public.set_updated_at();

-- Runs with its owner's permissions: users can read their history, but only
-- this trigger can write it.
create function public.record_status_change() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    insert into public.status_changes (application_id, user_id, to_status)
    values (new.id, new.user_id, new.status);
  elsif new.status is distinct from old.status then
    insert into public.status_changes (application_id, user_id, from_status, to_status)
    values (new.id, new.user_id, old.status, new.status);
  end if;
  return null;
end;
$$;

revoke execute on function public.set_updated_at() from public, anon, authenticated;
revoke execute on function public.record_status_change() from public, anon, authenticated;

create trigger applications_record_status_change
  after insert or update of status on public.applications
  for each row execute function public.record_status_change();

-- Permissions ---------------------------------------------------------------

alter table public.applications enable row level security;
alter table public.status_changes enable row level security;

revoke all on public.applications, public.status_changes from anon, authenticated;
grant select, insert, update, delete on public.applications to authenticated;
grant select on public.status_changes to authenticated;

create policy "Users read their own applications"
  on public.applications for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users create their own applications"
  on public.applications for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users update their own applications"
  on public.applications for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users delete their own applications"
  on public.applications for delete to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users read their own status history"
  on public.status_changes for select to authenticated
  using ((select auth.uid()) = user_id);
