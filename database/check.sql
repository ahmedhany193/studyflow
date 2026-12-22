-- SQL Editor, after registering two test accounts. Test rows are rolled back.
begin;
do $$
declare
  a uuid;
  b uuid;
  sid uuid;
  key_id text := gen_random_uuid()::text;
  batch jsonb;
begin
  select id into a from auth.users order by created_at,id limit 1;
  select id into b from auth.users where id<>a limit 1;
  if b is null then raise exception 'Register two test accounts first'; end if;
  perform set_config('request.jwt.claims', jsonb_build_object('sub',a,'role','authenticated')::text,true);
  set local role authenticated;
  batch := jsonb_build_array(jsonb_build_object('title','Demo','id',key_id,'subject',key_id,'completed',false,'dueDate','2027-01-10'));
  if public.add_study_tasks(batch)<>1 then raise exception 'Create failed'; end if;
  if public.add_study_tasks(batch)<>0 then raise exception 'Duplicate'; end if;
  select subject_id into strict sid from public.assignments where id=key_id;
  update public.assignments set completed=true where id=key_id;
  if not found then raise exception 'Owner update failed'; end if;
  perform set_config('request.jwt.claims', jsonb_build_object('sub',b,'role','authenticated')::text,true);
  if auth.uid() is distinct from b then raise exception 'Wrong identity'; end if;
  if exists(select from public.assignments where id=key_id) or exists(select from public.subjects where id=sid)
    then raise exception 'Cross-account read'; end if;
  update public.assignments set completed=false where id=key_id;
  if found then raise exception 'Cross-account update'; end if;
  delete from public.assignments where id=key_id;
  if found then raise exception 'Cross-account delete'; end if;
  begin
    insert into public.subjects(owner_id,name) values(a,'test-'||left(key_id,12));
    raise exception 'Forged owner accepted';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.assignments(id,title,subject_id,due_date) values(key_id,'Invalid',sid,current_date);
    raise exception 'Foreign subject accepted';
  exception when foreign_key_violation then null;
  end;
  perform set_config('request.jwt.claims', jsonb_build_object('sub',a,'role','authenticated')::text,true);
  delete from public.assignments where id=key_id and completed;
  if not found then raise exception 'Owner delete failed'; end if;
end $$;
rollback;
