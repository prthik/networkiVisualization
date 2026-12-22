begin;
set local role service_role;
do $$
declare
  film jsonb := '{"id":42,"title":"First","credits":{"cast":[{"id":1,"name":"Casey","credit_id":"a","character":"Pat"},{"id":2,"name":"Casey","credit_id":"b"}],"crew":[{"id":1,"name":"Casey","credit_id":"c","job":"Director"}]}}';
begin
  assert public.atlas_import('movie',film)=3;
  assert public.atlas_import('movie',film)=3;
  assert public.atlas_import('tv','{"id":42,"name":"Second","first_air_date":"","credits":{"cast":[],"crew":[]}}')=0;
  assert (select count(*) from public.atlas_titles where tmdb_id=42)=2;
  assert (select count(*) from public.atlas_people where name='Casey')=2;
  assert (select count(*) from public.atlas_credits where person_id=1)=2;
  begin
    perform public.atlas_import('movie','{"id":42,"title":"Bad","credits":{"cast":[{"id":1,"name":"Casey"}],"crew":[]}}');
    raise exception 'Expected invalid credit to fail';
  exception when not_null_violation then null;
  end;
  assert (select title from public.atlas_titles where media='movie' and tmdb_id=42)='First';
  assert (select count(*) from public.atlas_credits where title_id=42)=3;
  assert not has_function_privilege('anon','public.atlas_import(text,jsonb)','EXECUTE');
  assert not has_table_privilege('authenticated','public.atlas_titles','UPDATE');
end;
$$;
rollback;
