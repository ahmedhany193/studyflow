-- Test project only. Use after #16. All temporary writes roll back.
begin;
do $$
declare
  a uuid;
  original integer;
  probe text := gen_random_uuid()::text;
begin
  select id into strict a from auth.users order by created_at limit 1;
  perform set_config('request.jwt.claims',jsonb_build_object('sub',a,'role','authenticated')::text,true);
  set local role authenticated;
  perform public.save_assignment(jsonb_build_object('id',probe,'title','Probe','subject','Probe','dueDate','2027-01-01'),false);
  select count(*) into original from public.assignments;
  begin
    perform public.restore_planner('{"version":1,"subjects":["A"],"tasks":[{"subject":"B"}]}'::jsonb);
    raise exception 'Invalid restore succeeded';
  exception when no_data_found then null;
  end;
  if (select count(*) from public.assignments)<>original or not exists(select from public.assignments where id=probe)
  then raise exception 'Rollback failed'; end if;
end $$;
rollback;
