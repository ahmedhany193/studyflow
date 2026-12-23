-- One transaction. Replaces ONLY the signed-in user's planner after UI confirmation.
begin;
create or replace function public.restore_planner(payload jsonb)
returns integer language plpgsql security invoker set search_path='' as $$
declare
  student uuid := auth.uid();
  item jsonb;
  sid uuid;
  total integer := 0;
begin
  if student is null or payload->'version' is distinct from '1'::jsonb
     or jsonb_typeof(payload->'subjects') is distinct from 'array'
     or jsonb_typeof(payload->'tasks') is distinct from 'array' then
    raise exception 'Invalid backup';
  end if;
  delete from public.assignments where owner_id=student;
  delete from public.subjects where owner_id=student;
  for item in select value from jsonb_array_elements(payload->'subjects') loop
    if jsonb_typeof(item)<>'string' then raise exception 'Invalid subject'; end if;
    insert into public.subjects(name) values(item #>> '{}');
  end loop;
  for item in select value from jsonb_array_elements(payload->'tasks') loop
    select id into strict sid from public.subjects where owner_id=student and name=item->>'subject';
    insert into public.assignments(id,subject_id,title,due_date,completed,priority,notes)
      values(item->>'id',sid,item->>'title',(item->>'dueDate')::date,
        (item->>'completed')::boolean,item->>'priority',item->>'notes');
    total:=total+1;
  end loop;
  return total;
end $$;
revoke execute on function public.restore_planner(jsonb) from public,anon;
grant execute on function public.restore_planner(jsonb) to authenticated;
commit;
