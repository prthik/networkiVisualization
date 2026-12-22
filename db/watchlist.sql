-- Run once in Supabase SQL Editor. Only the server may access this table.
create table public.atlas_watchlists (
  owner_hash text primary key check (length(owner_hash) = 64),
  revision integer not null check (revision > 0),
  titles text[] not null check (cardinality(titles) <= 500)
);
alter table public.atlas_watchlists enable row level security;
revoke all on public.atlas_watchlists from public, anon, authenticated;
grant select, insert, update on public.atlas_watchlists to service_role;

-- A stale tab cannot overwrite a newer ranking.
create function public.atlas_save(owner_key text, expected integer, items text[])
returns integer language plpgsql security invoker set search_path = '' as $$
declare new_version integer;
begin
  if expected = 0 then
    insert into public.atlas_watchlists values(owner_key, 1, items)
    on conflict do nothing returning revision into new_version;
  else
    update public.atlas_watchlists set titles = items, revision = revision + 1
      where owner_hash = owner_key and revision = expected
      returning revision into new_version;
  end if;
  return coalesce(new_version, 0);
end;
$$;
revoke execute on function public.atlas_save(text, integer, text[]) from public, anon, authenticated;
grant execute on function public.atlas_save(text, integer, text[]) to service_role;
