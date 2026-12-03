-- ============================================================
-- Next Station · όλη η βάση σε ένα αρχείο
-- Supabase → SQL Editor → New query → επικόλλησε ΟΛΟ το αρχείο → Run.
-- Μπορείς να το ξανατρέξεις χωρίς πρόβλημα: δεν σβήνει δεδομένα.
-- ============================================================

-- 1. Τα δεδομένα κάθε χρήστη (απαντήσεις, δουλειές, «Τα δικά μου»,
--    οδηγοί, διαδρομές, πρόοδος στο «Μάθε», ζωάκι, ρυθμίσεις).
--    Όλα σε μία γραμμή ανά χρήστη, σε μορφή JSON.
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

drop policy if exists "Βλέπω μόνο τα δικά μου" on public.user_data;
create policy "Βλέπω μόνο τα δικά μου" on public.user_data
  for select using (auth.uid() = user_id);
drop policy if exists "Γράφω μόνο τα δικά μου" on public.user_data;
create policy "Γράφω μόνο τα δικά μου" on public.user_data
  for insert with check (auth.uid() = user_id);
drop policy if exists "Αλλάζω μόνο τα δικά μου" on public.user_data;
create policy "Αλλάζω μόνο τα δικά μου" on public.user_data
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2. Κοινό ζωάκι με φίλους.
create table if not exists public.pets (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null default 'Μετρούλης',
  members jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.pets enable row level security;
drop policy if exists "Τα μέλη βλέπουν το ζωάκι τους" on public.pets;
create policy "Τα μέλη βλέπουν το ζωάκι τους" on public.pets
  for select using (members ? auth.uid()::text);

-- Όλες οι αλλαγές γίνονται μόνο μέσα από αυτές τις συναρτήσεις.
create or replace function public.pet_create(p_name text, p_member jsonb)
returns public.pets language plpgsql security definer set search_path = public as $$
declare r public.pets; c text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  loop
    c := upper(substr(md5(random()::text), 1, 6));
    exit when not exists (select 1 from pets where code = c);
  end loop;
  insert into pets(code, name, members)
  values (c, coalesce(nullif(left(p_name, 24), ''), 'Μετρούλης'), jsonb_build_object(auth.uid()::text, p_member))
  returning * into r;
  return r;
end $$;

create or replace function public.pet_join(p_code text, p_member jsonb)
returns public.pets language plpgsql security definer set search_path = public as $$
declare r public.pets;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  update pets set members = members || jsonb_build_object(auth.uid()::text, p_member)
   where code = upper(trim(p_code))
     and (members ? auth.uid()::text or (select count(*) from jsonb_object_keys(members)) < 6)
  returning * into r;
  if r.id is null then raise exception 'not found'; end if;
  return r;
end $$;

create or replace function public.pet_update(p_id uuid, p_member jsonb)
returns public.pets language plpgsql security definer set search_path = public as $$
declare r public.pets;
begin
  update pets set members = jsonb_set(members, array[auth.uid()::text], p_member, true)
   where id = p_id and members ? auth.uid()::text
  returning * into r;
  return r;
end $$;

create or replace function public.pet_rename(p_id uuid, p_name text)
returns public.pets language plpgsql security definer set search_path = public as $$
declare r public.pets;
begin
  update pets set name = coalesce(nullif(left(p_name, 24), ''), name)
   where id = p_id and members ? auth.uid()::text
  returning * into r;
  return r;
end $$;

create or replace function public.pet_leave(p_id uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update pets set members = members - auth.uid()::text where id = p_id;
  delete from pets where id = p_id and members = '{}'::jsonb;
end $$;

revoke execute on function public.pet_create(text, jsonb), public.pet_join(text, jsonb),
  public.pet_update(uuid, jsonb), public.pet_rename(uuid, text), public.pet_leave(uuid) from public, anon;
grant execute on function public.pet_create(text, jsonb), public.pet_join(text, jsonb),
  public.pet_update(uuid, jsonb), public.pet_rename(uuid, text), public.pet_leave(uuid) to authenticated;

-- 3. «Διαγραφή λογαριασμού και όλων των δεδομένων» από τις Ρυθμίσεις.
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public, auth as $$
declare me uuid := auth.uid();
begin
  if me is null then raise exception 'Δεν είσαι συνδεδεμένη/ος'; end if;
  if to_regclass('public.pets') is not null then
    execute 'update public.pets set members = members - $1 where members ? $1' using me::text;
    execute 'delete from public.pets where members = ''{}''::jsonb';
  end if;
  delete from public.user_data where user_id = me;
  delete from auth.users where id = me;
end $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- ============================================================
-- Χρήσιμα ερωτήματα (προαιρετικά, μόνο για εσένα στο SQL Editor)
-- ============================================================
-- Πόσοι χρήστες υπάρχουν:
--   select count(*) from public.user_data;
-- Πόσοι μπήκαν την τελευταία εβδομάδα:
--   select count(*) from public.user_data where updated_at > now() - interval '7 days';
-- Πόσα κοινά ζωάκια υπάρχουν:
--   select count(*) from public.pets;
