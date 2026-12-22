begin;
create table public.atlas_titles (
  media text check (media in ('movie','tv')),
  tmdb_id integer check (tmdb_id > 0),
  title text not null check (btrim(title) <> ''),
  released date,
  overview text,
  poster_path text,
  synced_at timestamptz not null default now(),
  primary key(media,tmdb_id)
);
create index atlas_title_order on public.atlas_titles(title,media,tmdb_id);
create table public.atlas_people (
  tmdb_id integer primary key check (tmdb_id > 0),
  name text not null check (btrim(name) <> ''),
  profile_path text
);
create table public.atlas_credits (
  media text,
  title_id integer,
  credit_id text check (btrim(credit_id) <> ''),
  person_id integer not null references public.atlas_people(tmdb_id),
  kind text not null check (kind in ('cast','crew')),
  role_name text,
  primary key(media,title_id,credit_id),
  foreign key(media,title_id) references public.atlas_titles(media,tmdb_id) on delete cascade
);
create index atlas_filmography on public.atlas_credits(person_id,media,title_id);
alter table public.atlas_titles enable row level security;
alter table public.atlas_people enable row level security;
alter table public.atlas_credits enable row level security;
revoke all on public.atlas_titles, public.atlas_people, public.atlas_credits from public,anon,authenticated;
grant select,insert,update,delete on public.atlas_titles,public.atlas_people,public.atlas_credits to service_role;

-- One transaction per title. The upsert serializes concurrent refreshes.
create function public.atlas_import(m text, payload jsonb) returns integer
language plpgsql security invoker set search_path='' as $$
declare
  tid integer := (payload->>'id')::integer;
  entries jsonb;
  imported integer;
begin
  if jsonb_typeof(payload#>'{credits,cast}') is distinct from 'array'
     or jsonb_typeof(payload#>'{credits,crew}') is distinct from 'array' then
    raise exception 'Missing credits';
  end if;
  insert into public.atlas_titles(media,tmdb_id,title,released,overview,poster_path)
  values(m,tid,case when m='movie' then payload->>'title' else payload->>'name' end,
    nullif(case when m='movie' then payload->>'release_date' else payload->>'first_air_date' end,'')::date,
    payload->>'overview',payload->>'poster_path')
  on conflict(media,tmdb_id) do update set title=excluded.title, released=excluded.released,
    overview=excluded.overview,poster_path=excluded.poster_path,synced_at=now();

  select jsonb_agg(item || jsonb_build_object('kind',k)) into entries
    from unnest(array['cast','crew']) k
    cross join lateral jsonb_array_elements(payload->'credits'->k) item;
  insert into public.atlas_people(tmdb_id,name,profile_path)
    select distinct on (id) id,name,profile_path
    from jsonb_to_recordset(entries) as r(id integer,name text,profile_path text)
    order by id,profile_path nulls last
    on conflict(tmdb_id) do update set name=excluded.name,
      profile_path=coalesce(excluded.profile_path,public.atlas_people.profile_path);

  delete from public.atlas_credits where media=m and title_id=tid;
  insert into public.atlas_credits(media,title_id,credit_id,person_id,kind,role_name)
    select m,tid,item->>'credit_id',(item->>'id')::integer,item->>'kind',
      case when item->>'kind'='cast' then item->>'character' else item->>'job' end
    from jsonb_array_elements(entries) item;
  get diagnostics imported = row_count;
  return imported;
end;
$$;
revoke execute on function public.atlas_import(text,jsonb) from public,anon,authenticated;
grant execute on function public.atlas_import(text,jsonb) to service_role;
commit;
