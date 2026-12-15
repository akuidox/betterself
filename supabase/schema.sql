-- BetterSelf : tables, règles d'accès (RLS) et fonctions.
-- À exécuter une seule fois dans Supabase > SQL Editor, sur un projet neuf.
begin;

-- Données privées : journal, quêtes, saison, revues.
create table public.private_docs (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id         text not null check (char_length(id) between 1 and 80),
  data       jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 262144),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- Un duo : deux personnes au maximum, un défi commun.
create table public.duos (
  id             uuid primary key default gen_random_uuid(),
  challenge      jsonb check (challenge is null or (jsonb_typeof(challenge) = 'object' and octet_length(challenge::text) <= 65536)),
  invite_code    text unique,
  invite_expires timestamptz,
  created_at     timestamptz not null default now()
);

-- Ce que chaque membre partage avec l'autre.
create table public.duo_members (
  duo_id  uuid not null references public.duos (id) on delete cascade,
  user_id uuid not null unique references auth.users (id) on delete cascade,
  data    jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 262144),
  primary key (duo_id, user_id)
);

-- Duo de la personne connectée. SECURITY DEFINER évite une règle RLS récursive.
create function public.my_duo() returns uuid
language sql stable security definer set search_path = '' as
$$ select duo_id from public.duo_members where user_id = auth.uid() $$;

alter table public.private_docs enable row level security;
alter table public.duos         enable row level security;
alter table public.duo_members  enable row level security;

revoke all on public.private_docs, public.duos, public.duo_members from public, anon, authenticated;
grant select, insert, update, delete on public.private_docs to authenticated;
grant select, update (challenge)     on public.duos         to authenticated;
grant select, update (data), delete  on public.duo_members  to authenticated;

create policy "Chacun gère ses données privées" on public.private_docs
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create policy "Un membre lit son duo" on public.duos
  for select to authenticated using (id = (select public.my_duo()));
create policy "Un membre modifie le défi" on public.duos
  for update to authenticated
  using (id = (select public.my_duo())) with check (id = (select public.my_duo()));

create policy "Un membre lit les membres de son duo" on public.duo_members
  for select to authenticated using (duo_id = (select public.my_duo()));
create policy "Chacun modifie sa fiche" on public.duo_members
  for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Chacun peut quitter son duo" on public.duo_members
  for delete to authenticated using (user_id = (select auth.uid()));

-- Créer un duo, ou renouveler l'invitation de son duo. Retourne le code, valide 7 jours.
create function public.invite_to_duo(p_name text) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_duo  uuid;
  v_code text := replace(gen_random_uuid()::text, '-', '');
begin
  if v_user is null then raise exception 'not_signed_in'; end if;
  select duo_id into v_duo from public.duo_members where user_id = v_user;
  if v_duo is null then
    if char_length(trim(coalesce(p_name, ''))) not between 1 and 30 then raise exception 'bad_name'; end if;
    insert into public.duos (invite_code, invite_expires)
      values (v_code, now() + interval '7 days') returning id into v_duo;
    insert into public.duo_members (duo_id, user_id, data)
      values (v_duo, v_user, jsonb_build_object('name', trim(p_name), 'joined', floor(extract(epoch from now()) * 1000)));
    return v_code;
  end if;
  perform 1 from public.duos where id = v_duo for update;
  if (select count(*) from public.duo_members where duo_id = v_duo) >= 2 then raise exception 'duo_full'; end if;
  update public.duos set invite_code = v_code, invite_expires = now() + interval '7 days' where id = v_duo;
  return v_code;
end $$;

-- Rejoindre un duo avec un code. Le code ne sert qu'une fois.
create function public.join_duo(p_code text, p_name text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_duo  uuid;
begin
  if v_user is null then raise exception 'not_signed_in'; end if;
  if char_length(trim(coalesce(p_name, ''))) not between 1 and 30 then raise exception 'bad_name'; end if;
  if exists (select 1 from public.duo_members where user_id = v_user) then raise exception 'already_in_duo'; end if;
  select id into v_duo from public.duos
    where invite_code = p_code and invite_expires > now() for update;
  if v_duo is null then raise exception 'bad_code'; end if;
  if (select count(*) from public.duo_members where duo_id = v_duo) >= 2 then raise exception 'duo_full'; end if;
  insert into public.duo_members (duo_id, user_id, data)
    values (v_duo, v_user, jsonb_build_object('name', trim(p_name), 'joined', floor(extract(epoch from now()) * 1000)));
  update public.duos set invite_code = null, invite_expires = null where id = v_duo;
end $$;

-- Un duo sans membre est effacé.
create function public.drop_empty_duo() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.duos d where d.id = old.duo_id
    and not exists (select 1 from public.duo_members m where m.duo_id = d.id);
  return null;
end $$;
create trigger drop_empty_duo after delete on public.duo_members
  for each row execute function public.drop_empty_duo();

revoke execute on function public.my_duo(), public.invite_to_duo(text), public.join_duo(text, text), public.drop_empty_duo() from public, anon, authenticated;
grant execute on function public.my_duo(), public.invite_to_duo(text), public.join_duo(text, text) to authenticated;

commit;
