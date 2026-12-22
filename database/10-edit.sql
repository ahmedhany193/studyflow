-- Run after #28. Atomic create/edit, including optional fields for later features.
begin;
create or replace function public.save_assignment(item jsonb, editing boolean)
returns text language plpgsql security invoker set search_path='' as $$
declare
  sid uuid;
  label text := btrim(item->>'subject');
  task_id text := item->>'id';
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  insert into public.subjects(name) values(label) on conflict do nothing;
  select id into strict sid from public.subjects where owner_id=auth.uid() and lower(name)=lower(label);
  if editing then
    update public.assignments set title=btrim(item->>'title'),subject_id=sid,
      due_date=(item->>'dueDate')::date,notes=coalesce(item->>'notes',notes),
      priority=coalesce(item->>'priority',priority)
      where owner_id=auth.uid() and id=task_id;
    if not found then raise exception 'Assignment unavailable'; end if;
  else
    insert into public.assignments(id,title,subject_id,due_date,notes,priority)
      values(task_id,btrim(item->>'title'),sid,(item->>'dueDate')::date,
      coalesce(item->>'notes',''),coalesce(item->>'priority','Medium'));
  end if;
  return task_id;
end $$;
revoke execute on function public.save_assignment(jsonb,boolean) from public,anon;
grant execute on function public.save_assignment(jsonb,boolean) to authenticated;
commit;
