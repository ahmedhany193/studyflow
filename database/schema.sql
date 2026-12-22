-- Run once in a NEW Supabase project. Any error rolls back the setup.
begin;
create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (name=btrim(name) and char_length(name) between 1 and 40),
  unique(owner_id,id)
);
create unique index subjects_name_per_student on public.subjects(owner_id,lower(name));
create table public.assignments (
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  id text not null check (length(btrim(id)) between 1 and 128),
  subject_id uuid not null,
  title text not null check (char_length(btrim(title)) between 1 and 80),
  due_date date not null,
  completed boolean not null default false,
  notes text not null default '' check (char_length(notes)<=1000),
  priority text not null default 'Medium' check (priority in ('High','Medium','Low')),
  primary key(owner_id,id),
  foreign key(owner_id,subject_id) references public.subjects(owner_id,id)
);
alter table public.subjects enable row level security;
alter table public.assignments enable row level security;
revoke all on public.subjects, public.assignments from anon, public, authenticated;
grant select,insert,update,delete on public.subjects, public.assignments to authenticated;
create policy own_subjects on public.subjects for all to authenticated
  using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
create policy own_assignments on public.assignments for all to authenticated
  using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));

-- A single transaction supports both normal creation and confirmed Phase 1 migration.
create function public.add_study_tasks(items jsonb)
returns integer language plpgsql security invoker set search_path = '' as $$
declare
  item jsonb;
  sid uuid;
  label text;
  added integer := 0;
begin
  if auth.uid() is null or jsonb_typeof(items) is distinct from 'array' then
    raise exception 'Expected authenticated task array';
  end if;
  for item in select value from jsonb_array_elements(items) loop
    if exists(select 1 from public.assignments where owner_id=auth.uid() and id=item->>'id') then
      continue;
    end if;
    label := btrim(item->>'subject');
    insert into public.subjects(name) values(label) on conflict do nothing;
    select id into strict sid from public.subjects where owner_id=auth.uid() and lower(name)=lower(label);
    insert into public.assignments(id,subject_id,title,due_date,completed)
    values(item->>'id',sid,btrim(item->>'title'),(item->>'dueDate')::date,(item->>'completed')::boolean);
    added := added+1;
  end loop;
  return added;
end;
$$;
revoke execute on function public.add_study_tasks(jsonb) from public,anon;
grant execute on function public.add_study_tasks(jsonb) to authenticated;
commit;
