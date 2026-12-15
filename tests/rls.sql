-- Simule Supabase sur un Postgres vide, puis vérifie les règles d'accès.
-- Usage : psql -v ON_ERROR_STOP=1 -f tests/rls.sql (dans une base jetable, depuis la racine du dépôt)
\set QUIET on
do $$ begin
  if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
end $$;
create schema auth; create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as
$$ select (nullif(current_setting('request.jwt.claims', true),'')::json->>'sub')::uuid $$;
grant usage on schema auth, public to anon, authenticated;
-- Comme sur Supabase, les droits par défaut sont larges : le schéma doit les resserrer.
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on functions to anon, authenticated;
\ir ../supabase/schema.sql
insert into auth.users values ('00000000-0000-0000-0000-00000000000a'),('00000000-0000-0000-0000-00000000000b'),('00000000-0000-0000-0000-00000000000c');

create function public.t_as(x text) returns void language sql as
$$ select set_config('request.jwt.claims', json_build_object('sub','00000000-0000-0000-0000-00000000000'||x)::text, false) $$;
create function public.t_fails(q text, why text) returns void language plpgsql as $$
begin
  begin execute q; exception when others then
    if sqlerrm like '%'||why||'%' then return; end if; raise exception 'Mauvaise erreur pour [%] : %', q, sqlerrm; end;
  raise exception 'Aurait dû échouer : %', q;
end $$;
create function public.t_n(q text, n int) returns void language plpgsql as $$
declare c int; begin execute q; get diagnostics c = row_count; if c <> n then raise exception '% lignes au lieu de % : %', c, n, q; end if; end $$;
create table public.t_code (c text); grant all on public.t_code to authenticated;

set role authenticated;
select t_as('a');
insert into private_docs (id, data) values ('day-1', '{"note":"secret"}');
insert into t_code select invite_to_duo('Sam');
select t_as('b');
select t_n('select 1 from private_docs', 0);
select t_n('update private_docs set data=''{}''', 0);
select t_n('delete from private_docs', 0);
select t_fails($$insert into private_docs values ('00000000-0000-0000-0000-00000000000a','x','{}')$$, 'row-level security');
select t_n('select 1 from duos', 0);
select t_n('select 1 from duo_members', 0);
select t_fails($$select join_duo('faux','Alex')$$, 'bad_code');
select join_duo((select c from t_code), 'Alex');
select t_n('select 1 from duo_members', 2);
select t_n('select 1 from private_docs', 0);
select t_n($$update duos set challenge='{"title":"x"}'$$, 1);
select t_n($$update duo_members set data='{"name":"Pirate"}' where user_id='00000000-0000-0000-0000-00000000000a'$$, 0);
select t_fails($$update duo_members set duo_id=gen_random_uuid()$$, 'permission denied');
select t_fails($$update duos set invite_code='abc'$$, 'permission denied');
select t_fails($$insert into duo_members values (my_duo(),auth.uid(),'{}')$$, 'permission denied');
select t_fails($$select invite_to_duo('Alex')$$, 'duo_full');
select t_as('c');
select t_fails($$select join_duo((select c from t_code),'Tiers')$$, 'bad_code');
select t_n('select 1 from duos', 0);
select t_n('select 1 from duo_members', 0);
select t_n($$update duos set challenge=null$$, 0);
select t_as('b');
select t_n('delete from duo_members', 1);
select t_as('a');
select t_n('select 1 from duo_members', 1);
update t_code set c = invite_to_duo('Sam');
reset role; update duos set invite_expires = now() - interval '1 second'; set role authenticated;
select t_as('c');
select t_fails($$select join_duo((select c from t_code),'Tiers')$$, 'bad_code');
select t_as('a');
select t_n('delete from duo_members', 1);
reset role;
select t_n('select 1 from duos', 0);
set role anon;
select t_fails('select 1 from private_docs', 'permission denied');
select t_fails($$select invite_to_duo('x')$$, 'permission denied');
reset role;
drop table t_code; drop function t_as(text), t_fails(text,text), t_n(text,int);
\echo Règles d accès : OK
