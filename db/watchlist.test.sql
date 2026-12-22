-- Run after watchlist.sql in a disposable database.
begin;
set local role service_role;
do $$
declare
  a text := repeat('a',64);
  b text := repeat('b',64);
begin
  assert public.atlas_save(a,0,array['barbie','inception'])=1;
  assert public.atlas_save(a,0,array['barbie'])=0;
  assert public.atlas_save(a,1,array['inception','barbie'])=2;
  assert public.atlas_save(a,1,array['barbie'])=0;
  assert public.atlas_save(b,2,array['barbie'])=0;
  assert (select titles from public.atlas_watchlists where owner_hash=a)=array['inception','barbie'];
  assert public.atlas_save(a,2,array[]::text[])=3;
  assert not has_table_privilege('anon','public.atlas_watchlists','SELECT');
  assert not has_function_privilege('authenticated','public.atlas_save(text,integer,text[])','EXECUTE');
end;
$$;
rollback;
