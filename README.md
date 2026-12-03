# Next Station

*Προσοχή στο κενό. Γέμισέ το.*

Ό,τι θες, offline, στο μετρό, και βγαίνεις από τον συρμό νιώθοντας ότι έκανες κάτι. Για όσους περνούν πολλή ώρα στις διαδρομές της Αθήνας. Σε κάθε κομμάτι της διαδρομής διαλέγεις τι θα κάνεις:

- **Σκέψου:** απαντάς σε ερωτήσεις για σένα και βλέπεις μοτίβα.
- **Τακτοποίησε:** γρήγορες αποστολές (1–4′), οδηγοί βήμα βήμα για email, φωτογραφίες, συνδρομές, σημειώσεις κ.ά., και «Οργάνωσε την εβδομάδα» σε 5 λεπτά.
- **Παρατήρησε:** κάνεις μικρές αποστολές και γράφεις ιστορίες.
- **Παρέα:** μικρές κοινωνικές αποστολές χωρίς πίεση, παιχνίδια για δύο στο ίδιο κινητό χωρίς ίντερνετ (πινγκ πονγκ, «Ποια στάση;»), και κοινή αποστολή της ημέρας για την παρέα σου. Η παρέα είναι η ίδια με του κοινού ζωακιού, άρα δεν χρειάζεται καμία νέα SQL.
- **Ξεκουράσου:** δεν κάνεις τίποτα, και αυτό μετράει κι αυτό.

Στο **Μάθε** περνάς κάρτες με τεκμηριωμένα ευρήματα από 12 θέματα: ψυχολογία, εγκέφαλο & σώμα, Αθήνα & μετρό, διάστημα, χρήματα, φύση, λέξεις, όπως στο Tinder: τις σύρεις δεξιά αν το ήξερες και αριστερά αν είναι νέο. Όσα δεν ήξερες ξαναέρχονται σε 1, 3 και 7 μέρες, για να τα μάθεις πραγματικά. Κάθε κάρτα γράφει από ποια μελέτη προέρχεται.

Κάθε δραστηριότητα σού δίνει ένα κουλούρι για να ταΐσεις τον **Μετρούλη**, τον κάτοικο των τούνελ. Ξεκινάει ως αυγό και μεγαλώνει σε 6 στάδια. Μπορείς να το μεγαλώνεις μόνος σου ή μαζί με φίλους.

Στην αρχή διαλέγεις πώς θα φαίνεται η αρχική: **Στάσεις μετρό** (όλες οι δραστηριότητες σε μια γραμμή, η επόμενη στάση ανοιχτή με πρόταση) ή **Μία κάρτα τη φορά** (σύρεις για την επόμενη πρόταση). Αλλάζει από τις Ρυθμίσεις.

Δουλεύει χωρίς σύνδεση. Αν θέλεις, κρατάει τα δεδομένα σου σε βάση και κάθε φίλος σου έχει τον δικό του λογαριασμό.

## Τα αρχεία

| Αρχείο | Τι είναι |
|---|---|
| `index.html` | Όλη η εφαρμογή |
| `config.js` | Τα στοιχεία της βάσης (προαιρετικό) |
| `sw.js` | Κάνει την εφαρμογή να ανοίγει χωρίς σύνδεση |
| `supabase-setup.sql` | Όλη η SQL της βάσης σε ένα αρχείο (για το Supabase) |
| `privacy.html` | Η πολιτική απορρήτου (ανοίγει από τις Ρυθμίσεις) |
| `vendor/` | Βιβλιοθήκες που τρέχουν μέσα στο κινητό: SQLite (sql.js, MIT), pdf.js (Apache 2.0), JSZip (MIT) |
| `cardgen.js` | Ο «κόφτης» που κάνει τις σημειώσεις σου κάρτες |
| `fonts/` | Οι γραμματοσειρές, για να μη φορτώνεται τίποτα από τρίτους |
| `manifest.webmanifest`, `icon*.png`, `icon.svg`, `apple-touch-icon.png` | Για να μπαίνει στην αρχική οθόνη του κινητού σαν εφαρμογή |

---

## 1. Ανέβασμα στο GitHub Pages (δωρεάν)

1. Φτιάξε λογαριασμό στο github.com, αν δεν έχεις.
2. Πάτα **New repository**. Δώσε όνομα, π.χ. `diadromi`, και επίλεξε **Public**.
3. Μέσα στο repository πάτα **Add file → Upload files** και ανέβασε όλα τα αρχεία αυτού του φακέλου, μαζί με τον φάκελο `fonts` (σύρε ολόκληρο τον φάκελο στο παράθυρο).
4. Πήγαινε **Settings → Pages**. Στο **Source** διάλεξε **Deploy from a branch**, branch **main**, φάκελο **/ (root)**, και πάτα **Save**.
5. Μετά από 1–2 λεπτά η εφαρμογή είναι στο `https://ΤΟ-ΟΝΟΜΑ-ΣΟΥ.github.io/diadromi/`.

## 2. Για να ανοίγει χωρίς σύνδεση

1. Άνοιξε τον σύνδεσμο **μία φορά με ίντερνετ**.
2. Πρόσθεσέ την στην αρχική οθόνη:
   - **iPhone (Safari):** κουμπί Κοινοποίηση → **Προσθήκη στην οθόνη Αφετηρίας**.
   - **Android (Chrome):** μενού ⋮ → **Εγκατάσταση εφαρμογής** ή **Προσθήκη στην αρχική οθόνη**.
3. Από εκεί και πέρα ανοίγει και μέσα στο τούνελ.

Ό,τι κάνεις χωρίς σήμα αποθηκεύεται στο κινητό. Αν έχεις λογαριασμό, ανεβαίνει στη βάση μόλις ξαναβρείς σύνδεση.

**Όταν αλλάζεις κάτι στα αρχεία:** στο `sw.js` άλλαξε τον αριθμό στο `diadromi-v32` (π.χ. σε `v4`), ώστε να ενημερωθούν τα κινητά.

---

## 3. Λογαριασμοί και βάση (προαιρετικό, δωρεάν)

Χωρίς αυτό το βήμα η εφαρμογή δουλεύει κανονικά, αλλά τα δεδομένα μένουν μόνο στο κινητό. Με αυτό, κάθε χρήστης:

- μπαίνει με το email του, χωρίς κωδικό πρόσβασης: του έρχεται ένας κωδικός μιας χρήσης,
- βλέπει μόνο τα δικά του δεδομένα,
- τα βρίσκει από όποιο κινητό κι αν μπει.

### α. Φτιάξε project στο Supabase

> **Συντόμευση:** το αρχείο `supabase-setup.sql` έχει όλη τη SQL των βημάτων α, ε και στ μαζί. Άνοιξε το **SQL Editor**, επικόλλησε όλο το αρχείο και πάτα **Run**. Μπορείς να το τρέξεις ξανά χωρίς να χαθεί τίποτα.

1. Μπες στο supabase.com και φτιάξε ένα δωρεάν project.
2. Άνοιξε το **SQL Editor**, επικόλλησε τα παρακάτω και πάτα **Run**:

```sql
create table public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

create policy "Βλέπω μόνο τα δικά μου" on public.user_data
  for select using (auth.uid() = user_id);
create policy "Γράφω μόνο τα δικά μου" on public.user_data
  for insert with check (auth.uid() = user_id);
create policy "Αλλάζω μόνο τα δικά μου" on public.user_data
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

Οι τρεις κανόνες (policies) εξασφαλίζουν ότι κανείς δεν μπορεί να δει τα δεδομένα άλλου χρήστη.

### β. Βάλε τον κωδικό στο email σύνδεσης
**Authentication → Emails (Email Templates)**. Στα πρότυπα **Magic Link** και **Confirm signup**, πρόσθεσε μια γραμμή όπως:

```
Ο κωδικός σου: {{ .Token }}
```

Η εφαρμογή ζητάει αυτόν τον κωδικό. Έτσι η σύνδεση δουλεύει και μέσα από την εφαρμογή της αρχικής οθόνης.

### γ. Σύνδεσε την εφαρμογή με τη βάση
**Project Settings → API** (ή **API Keys**). Αντίγραψε:
- το **Project URL**,
- το **anon** ή **publishable** key. **Όχι** το `service_role` ή `secret`.

Βάλ’ τα στο `config.js` και ανέβασέ το ξανά στο GitHub:

```js
window.APP_CONFIG = {
  supabaseUrl: "https://abcdefgh.supabase.co",
  supabaseKey: "το-anon-key-σου"
};
```

Το anon key μπορεί να φαίνεται δημόσια. Τα δεδομένα τα προστατεύουν οι κανόνες του βήματος α.

### δ. Email για πολλούς χρήστες
Η δωρεάν αποστολή email του Supabase έχει μικρό όριο ανά ώρα και είναι φτιαγμένη για δοκιμές. Αν θα το δώσεις σε αρκετούς φίλους, βάλε δικό σου SMTP στο **Authentication → Emails → SMTP Settings**. Υπάρχουν δωρεάν πάροχοι για λίγα email, π.χ. Resend ή Brevo.

### ε. Κοινός Μετρούλης με φίλους (παρέα)
Για να μεγαλώνετε τον Μετρούλη μαζί, τρέξε στο **SQL Editor** και αυτό:

```sql
create table public.pets (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null default 'Μετρούλης',
  members jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.pets enable row level security;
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
```

Ο ένας πατάει **Μετρούλης → Φτιάξε παρέα** και παίρνει έναν κωδικό 6 χαρακτήρων. Οι φίλοι πατάνε **Έχω κωδικό** και τον γράφουν. Μέχρι 6 άτομα ανά παρέα.

---

### στ. Διαγραφή λογαριασμού μέσα από την εφαρμογή
Για να δουλεύει το κουμπί **Ρυθμίσεις → Διαγραφή λογαριασμού και όλων των δεδομένων**, τρέξε κι αυτό στο **SQL Editor**:

```sql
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
```

Σβήνει τα δεδομένα του χρήστη, τον βγάζει από κοινές παρέες (αν μείνει άδεια, σβήνεται κι αυτή) και σβήνει τον λογαριασμό του. Χωρίς λογαριασμό, το κουμπί σβήνει απλώς όλα τα δεδομένα από τη συσκευή.

## 4. Δώσ’ το σε φίλους
Στείλε τους τον σύνδεσμο του GitHub Pages. Από τις **Ρυθμίσεις → Δώσ’ το σε φίλους** τον αντιγράφεις με ένα πάτημα. Ο καθένας:
- μπαίνει με το δικό του email, αν έχεις στήσει τη βάση,
- ή τη χρησιμοποιεί χωρίς λογαριασμό, και τότε τα δεδομένα μένουν στο κινητό του.

## Χρήσιμο να ξέρεις
- Ο χάρτης είναι σχηματικός και δείχνει τις Γραμμές 1, 2 και 3 με τους 66 σταθμούς τους. Οι χρόνοι είναι εκτίμηση, με προεπιλογή 2′ ανά στάση και 4′ για αλλαγή. Τους αλλάζεις στις Ρυθμίσεις ή σε κάθε διαδρομή.
- Η κουκκίδα στον χάρτη δείχνει **περίπου** πού είσαι, με βάση τον χρόνο. Δεν χρησιμοποιεί GPS. Όταν κατεβαίνεις ή αλλάζεις γραμμή, πάτα «Επόμενο».
- Εξαγωγή δεδομένων: **Ρυθμίσεις → Εξαγωγή και αντίγραφο → Λήψη αρχείου** (JSON) ή **Αντιγραφή**. Το επικολλάς σε άλλο κινητό στο **Επαναφορά από αντίγραφο**.
- Στο iPhone, πρόσθεσε την εφαρμογή στην οθόνη Αφετηρίας. Αλλιώς ο Safari μπορεί να σβήσει τα τοπικά δεδομένα μιας σελίδας που δεν έχεις ανοίξει για μέρες. Με λογαριασμό, τα δεδομένα είναι ασφαλή στη βάση ούτως ή άλλως.

## Νομικά και ασφάλεια
- Η εφαρμογή είναι **ανεξάρτητη και δεν συνδέεται με τη ΣΤΑΣΥ ή το Αττικό Μετρό**. Το γράφει στην πρώτη οθόνη και στις Ρυθμίσεις.
- Η πολιτική απορρήτου είναι στο `privacy.html`. Αν θέλεις, πρόσθεσε ένα email επικοινωνίας στην ενότητα «Επικοινωνία».
- Αν στήσεις βάση, διάλεξε περιοχή στην ΕΕ (π.χ. Frankfurt) όταν φτιάχνεις το project στο Supabase.

## Η βάση στη συσκευή (SQLite)
- Τα δεδομένα κάθε χρήστη ζουν σε πραγματική βάση **SQLite** μέσα στον browser του κινητού (sql.js, δηλαδή SQLite σε WebAssembly). Η βάση σώζεται στο IndexedDB και δουλεύει χωρίς ίντερνετ.
- Πίνακες: `log` (απαντήσεις, αποστολές, ξεκούραση), `tasks`, `routes`, `my_questions`, `my_guides`, και `kv` για ρυθμίσεις, πρόοδο και Μετρούλη.
- Την πρώτη φορά μεταφέρει αυτόματα ό,τι υπήρχε στο localStorage. Κάθε αλλαγή γράφεται αμέσως και στο localStorage, οπότε αν κλείσεις την εφαρμογή πριν σωθεί η βάση, τη συμπληρώνει στο επόμενο άνοιγμα. Αν ο browser δεν υποστηρίζει SQLite, η εφαρμογή συνεχίζει με localStorage.
- Στις **Ρυθμίσεις → Η βάση στη συσκευή** βλέπεις τους πίνακες, κατεβάζεις τη βάση ως `.sqlite` (ανοίγει με το DB Browser for SQLite) και τρέχεις ερωτήματα `SELECT` σε αντίγραφό της.
- Ο λογαριασμός και ο συγχρονισμός με το Supabase (PostgreSQL) δουλεύουν όπως πριν.

## Κάρτες από τις σημειώσεις σου
Στο **Μάθε → + Σημειώσεις** ανεβάζεις **PDF**, **PowerPoint (.pptx)** ή κείμενο, και η εφαρμογή το κόβει σε κάρτες επανάληψης. Γίνεται μέσα στο κινητό, χωρίς ίντερνετ και χωρίς AI:
- **Ορισμοί:** «Όρος: εξήγηση» και «Χ είναι / ορίζεται ως / αποτελεί…» γίνονται «Τι είναι «Χ»;».
- **Ενότητες:** κάθε τίτλος ή διαφάνεια γίνεται «ποια είναι τα βασικά σημεία;» με τις κουκκίδες του.
- **Συμπλήρωσε το κενό:** κρύβεται η πιο σημαντική λέξη της πρότασης, δηλαδή όροι που επανέρχονται, ονόματα, χρονιές.

Στο Μάθε, το **«Οι σημειώσεις μου»** σε αφήνει να διαβάζεις μόνο τις δικές σου κάρτες: όλα τα μαθήματα μαζί ή ένα-ένα, με πρόοδο ανά μάθημα. Φαίνεται και στην αρχική. Πριν την αποθήκευση βλέπεις όλες τις κάρτες, και τις διορθώνεις, σβήνεις ή προσθέτεις δικές σου. Μετά μπαίνουν στο Μάθε με «Δείξε την απάντηση» και επανάληψη σε 1, 3 και 7 μέρες. Τα σκαναρισμένα PDF και τα παλιά .ppt/.doc δεν διαβάζονται: κάνε «Αποθήκευση ως» PDF ή .pptx.

## Τι δουλεύει χωρίς ίντερνετ
Μετά την πρώτη φορά που ανοίγεις την εφαρμογή με σύνδεση, **όλα** δουλεύουν offline: διαδρομές και χάρτης, όλες οι δραστηριότητες, το Μάθε και οι κάρτες από PDF/PowerPoint, ο Μετρούλης, το πινγκ πονγκ, η βάση SQLite, η εξαγωγή δεδομένων.
Ίντερνετ χρειάζεται μόνο για ό,τι αφορά άλλους ανθρώπους ή άλλα κινητά: σύνδεση στον λογαριασμό, συγχρονισμός, κοινός Μετρούλης και αποστολή της παρέας. Ό,τι κάνεις offline συγχρονίζεται μόνο του μόλις βρεις σήμα.

## Τι νέο (v32)
- **Σκέψου:** περισσότερα «τι μαθαίνεις για σένα»: καλύτερη και χειρότερη μέρα της εβδομάδας, πώς άλλαξε η διάθεση ή το άγχος σε σχέση με την προηγούμενη εβδομάδα, μέρες στη σειρά, για τι γράφεις πιο συχνά, ξεκούραση και άγχος. Υπάρχει ελεύθερο γράψιμο, και μια «Η εβδομάδα σου σε 3 ερωτήσεις» μία φορά την εβδομάδα.
- **Τακτοποίησε:** θυμάται σε ποιο βήμα έμεινες και σου προτείνει «Συνέχισε… Επόμενο βήμα: …», και στην αρχική.
- **Μετρούλης:** στο **Περίπτερο** ξοδεύεις κουλούρια σε γυαλιά, ακουστικά, σκουφάκι, βιβλίο, φρέντο, καθίσματα Γραμμής 1 ή 2 και νυχτερινό ουρανό.
- **Παραγωγικότητα:** το «Εγώ» δείχνει πόσο χρόνο αξιοποίησες περίπου την εβδομάδα, και το τέλος κάθε διαδρομής πόσο αξιοποίησες σε αυτή.
- **Εξετάσεις:** βάζεις ημερομηνία εξέτασης σε κάθε μάθημα και η εφαρμογή σού λέει πόσες κάρτες τη μέρα χρειάζεσαι, με μπάρα «σήμερα 3/4». Το μάθημα με την πιο κοντινή εξέταση έρχεται πρώτο.
