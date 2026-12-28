-- ============================================================================
-- Creative Teak — Supabase PostgreSQL Schema, RLS Policies, Storage & Seed
-- Run this entire script once in Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Room Categories Table
create table if not exists public.categories (
  slug text primary key,
  code text not null default 'CAT 01',
  tone text not null default 'chartreuse',
  cover text not null default '/images/hero-credenza.jpg',
  name_en text not null,
  name_id text not null,
  desc_en text not null default '',
  desc_id text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Furniture Products Table
create table if not exists public.products (
  id text primary key,
  code text not null default 'NO. 01',
  name text not null,
  room text not null references public.categories(slug) on update cascade on delete restrict,
  status text not null default 'published' check (status in ('published', 'draft')),
  default_finish_id text not null default 'honey',
  badge_en text not null default '',
  badge_id text not null default '',
  badge_tone text not null default 'chartreuse',
  dimensions text not null default '',
  price text not null default '',
  material_en text not null default '',
  material_id text not null default '',
  finish_en text not null default '',
  finish_id text not null default '',
  hardware_en text not null default '',
  hardware_id text not null default '',
  lead_time_en text not null default '',
  lead_time_id text not null default '',
  custom_sizing_en text not null default '',
  custom_sizing_id text not null default '',
  care_en text not null default '',
  care_id text not null default '',
  note_en text not null default '',
  note_id text not null default '',
  highlights_en jsonb not null default '[]'::jsonb,
  highlights_id jsonb not null default '[]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  video_url text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Site Settings Table ('studio' and 'hero' JSON documents)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Auto-update updated_at timestamp trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

drop trigger if exists trg_settings_updated_at on public.site_settings;
create trigger trg_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 4. Row Level Security (RLS)
--    - Storefront visitors (anon): Read-only on categories, settings, & published products
--    - Authenticated studio admins: Full CRUD on everything (including drafts)
-- ============================================================================
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.site_settings enable row level security;

-- Categories Policies
drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories"
  on public.categories for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin can manage categories" on public.categories;
create policy "Admin can manage categories"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

-- Products Policies
drop policy if exists "Public can read published products" on public.products;
create policy "Public can read published products"
  on public.products for select
  to anon
  using (status = 'published');

drop policy if exists "Admin can manage all products" on public.products;
create policy "Admin can manage all products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

-- Site Settings Policies
drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Admin can manage site settings" on public.site_settings;
create policy "Admin can manage site settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

-- ============================================================================
-- 5. Storage Bucket for HD Furniture Photos & Ambient Videos
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view media" on storage.objects;
create policy "Public can view media"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'media');

drop policy if exists "Admin can upload media" on storage.objects;
create policy "Admin can upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media');

drop policy if exists "Admin can update media" on storage.objects;
create policy "Admin can update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media');

drop policy if exists "Admin can delete media" on storage.objects;
create policy "Admin can delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media');

-- ============================================================================
-- 6. Initial Seed Data (Idempotent — safe to re-run)
-- ============================================================================
insert into public.categories (slug, code, tone, cover, name_en, name_id, desc_en, desc_id, sort_order)
values
  ('bedroom', 'CAT 01', 'chartreuse', '/images/nightstand.jpg', 'Bedroom', 'Kamar Tidur', 'Slim 32 cm bedside tables and low-profile solid teak frames sized for tight apartment clearances.', 'Meja samping ramping 32 cm dan rangka jati solid untuk celah kamar apartemen yang ringkas.', 1),
  ('bath', 'CAT 02', 'cobalt', '/images/cabinet-closed.jpg', 'Bath', 'Kamar Mandi', '24 cm shallow over-toilet cabinets sealed in moisture-resistant matte oil to handle daily bathroom steam.', 'Kabinet atas kloset kedalaman 24 cm dengan lapisan matte oil tahan uap lembap kamar mandi.', 2),
  ('living', 'CAT 03', 'vermilion', '/images/lounge-chair.jpg', 'Living', 'Ruang Tamu', 'Mortise-and-tenon lounge seating and fluted credenzas built from 25–30 mm solid teak planks.', 'Kursi santai sambungan purus dan credenza fluted dari papan jati solid tebal 25–30 mm.', 3),
  ('dining', 'CAT 04', 'sage', '/images/dining-set.jpg', 'Dining', 'Ruang Makan', '30 mm solid Perhutani teak tables sealed in food-safe matte topcoat against coffee, oil, and heat.', 'Meja makan jati Perhutani tebal 30 mm dengan lapisan matte food-safe tahan noda kopi dan minyak.', 4)
on conflict (slug) do nothing;

insert into public.products (
  id, code, name, room, status, default_finish_id, badge_en, badge_id, badge_tone,
  dimensions, price, material_en, material_id, finish_en, finish_id,
  hardware_en, hardware_id, lead_time_en, lead_time_id,
  custom_sizing_en, custom_sizing_id, care_en, care_id, note_en, note_id,
  highlights_en, highlights_id, images, video_url, sort_order
)
values
  (
    'kala-nightstand', 'NO. 01', 'Kala Slim Nightstand', 'bedroom', 'published', 'honey',
    'PULL-OUT TRAY', 'LACI TARIK', 'chartreuse',
    '32 × 42 × 65 CM', 'Rp 2.850.000',
    'Solid Teak · Honey Matte', 'Jati Solid · Honey Matte',
    'Natural Satin Wax', 'Natural Satin Wax',
    'Brushed Brass Knobs, Sliding Top Tray', 'Knob Kuningan, Tray Tarik Atas',
    '2–3 Weeks', '2–3 Minggu',
    'Width 28–45 cm · Height 55–72 cm', 'Lebar 28–45 cm · Tinggi 55–72 cm',
    'Wipe with dry soft cloth; re-wax yearly', 'Lap kain lembut kering; re-wax tiap tahun',
    'Narrow footprint for modern bedsides, with a concealed pull-out tray for morning coffee, glasses, or books.',
    'Proporsi ramping buat sisi ranjang modern, dengan tray tarik tersembunyi buat kopi pagi, kacamata, atau buku.',
    '["Concealed solid-teak pull-out serving tray under top rim","Two full-depth drawers with solid brushed brass knobs","Tapered solid teak legs with soft rounded upper rails"]'::jsonb,
    '["Tray tarik jati solid tersembunyi di bawah bibir meja atas","Dua laci penuh dengan knob kuningan brushed solid","Kaki tirus jati solid dengan pinggiran atas membulat halus"]'::jsonb,
    '[{"src":"/images/nightstand.jpg","label":"angleClosed","customLabel":"Front"}]'::jsonb,
    '', 1
  ),
  (
    'nara-cabinet', 'NO. 02', 'Nara Scallop Cabinet', 'bath', 'published', 'walnut',
    'FLUTED DOORS', 'PINTU FLUTED', 'cobalt',
    '64 × 24 × 168 CM', 'Rp 4.200.000',
    'Solid Teak · Deep Walnut', 'Jati Solid · Deep Walnut',
    'Moisture-Sealed Matte Oil', 'Matte Oil Tahan Lembap',
    'Soft-Close Hinges, Matte Black Ring', 'Engsel Soft-Close, Ring Hitam Matte',
    '3–4 Weeks', '3–4 Minggu',
    'Clearance tailored to your toilet tank height', 'Tinggi kolong disesuaikan tinggi tangki kloset',
    'Splash-resistant; wipe standing water dry', 'Tahan cipratan; lap kering bila tergenang air',
    'Vertical reeded doors with a playful scalloped bottom edge. Turns unused bathroom wall space into warm storage.',
    'Pintu beralur vertikal dengan potongan scalloped di bawah. Mengubah area kosong kamar mandi jadi storage hangat.',
    '["Precision-milled vertical fluted doors with scalloped hem","Moisture-sealed matte oil engineered for humid bathrooms","Open mid-shelf + two internal compartments + side towel ring"]'::jsonb,
    '["Pintu beralur vertikal presisi dengan potongan bawah scalloped","Finishing matte oil khusus area lembap kamar mandi","Rak tengah terbuka + dua rak dalam + gantungan handuk samping"]'::jsonb,
    '[{"src":"/images/cabinet-closed.jpg","label":"angleClosed","customLabel":"Closed"},{"src":"/images/cabinet-open.jpg","label":"angleOpen","customLabel":"Open"}]'::jsonb,
    '', 2
  ),
  (
    'loka-lounge', 'NO. 03', 'Loka Bouclé Lounge', 'living', 'published', 'natural',
    'SIGNATURE', 'UNGGULAN', 'vermilion',
    '72 × 78 × 74 CM', 'Rp 5.400.000',
    'Solid Teak · Cream Bouclé', 'Jati Solid · Bouclé Krem',
    'Hand-Rubbed Matte Oil', 'Matte Oil Gosok Tangan',
    'Exposed Mortise & Tenon Joinery', 'Sambungan Purus Terbuka',
    '3–4 Weeks', '3–4 Minggu',
    'Fabric options: Cream Bouclé, Linen, Sage Canvas', 'Pilihan kain: Bouclé Krem, Linen, Kanvas Sage',
    'Removable zipped cushion covers for easy cleaning', 'Sarung bantalan beresleting mudah dilepas-cuci',
    'Sculpted low armrests and exposed solid teak joinery balanced with soft cream bouclé.',
    'Sandaran lengan melengkung dengan sambungan kayu ekspos, dipadu bantalan bouclé krem yang empuk.',
    '["Wide sculpted solid teak armrests with tactile grain","Traditional exposed mortise-and-tenon frame, zero visible screws","High-resilience foam wrapped in heavy cream bouclé"]'::jsonb,
    '["Sandaran tangan jati solid lebar dengan lekuk ergonomis","Rangka sambungan purus tradisional ekspos tanpa sekrup terlihat","Busa density tinggi dibalut kain bouclé krem tebal"]'::jsonb,
    '[{"src":"/images/lounge-chair.jpg","label":"angleClosed","customLabel":"Front"}]'::jsonb,
    '', 3
  ),
  (
    'rua-dining', 'NO. 04', 'Rua Compact Dining', 'dining', 'published', 'honey',
    'MADE TO ORDER', 'CUSTOM UKURAN', 'chartreuse',
    '150 × 85 × 75 CM', 'Rp 9.800.000',
    'Perhutani Teak · Amber', 'Jati Perhutani · Amber',
    'Food-Safe Water-Based Matte', 'Water-Based Matte Aman Makanan',
    'Soft Chamfer Edge, 4 Curved Chairs', 'Pinggiran Chamfer, 4 Kursi Lengkung',
    '4 Weeks', '4 Minggu',
    'Available in 4-seater (140 cm) to 8-seater (240 cm)', 'Tersedia 4 kursi (140 cm) hingga 8 kursi (240 cm)',
    'Stain-resistant matte topcoat; use coasters for hot pans', 'Topcoat matte tahan noda; gunakan tatakan untuk panci panas',
    'Sized for urban dining spaces without feeling cramped. Soft rounded corners and clean leg geometry.',
    'Proporsi pas untuk ruang makan urban. Sudut membulat halus dengan kaki ramping yang tetap kokoh.',
    '["Solid 3 cm Perhutani teak tabletop with gentle chamfered underside","Four curved-back dining chairs that tuck cleanly beneath apron","Food-safe matte sealer that protects against coffee & oil spills"]'::jsonb,
    '["Daun meja jati solid Perhutani tebal 3 cm dengan pinggiran chamfer halus","Empat kursi sandaran lengkung yang masuk rapi di bawah meja","Lapisan matte food-safe tahan tumpahan kopi dan minyak"]'::jsonb,
    '[{"src":"/images/dining-set.jpg","label":"angleClosed","customLabel":"Front"}]'::jsonb,
    '', 4
  )
on conflict (id) do nothing;

insert into public.site_settings (key, value)
values
  (
    'studio',
    '{"brand":"Creative Teak","whatsappNumber":"6281234567890","location":"JEPARA / JAKARTA","instagram":"@creativeteak.id"}'::jsonb
  ),
  (
    'hero',
    '{"image":"/images/hero-credenza.jpg","stamp":"LOOKBOOK 01 — JEPARA WORKSHOP","caption":{"en":"00 / SORA FLUTED CREDENZA — 180 × 45 × 72 CM · TPK PERHUTANI TEAK","id":"00 / SORA FLUTED CREDENZA — 180 × 45 × 72 CM · JATI TPK PERHUTANI"},"title":{"en":"Solid teak,\nminus the nostalgia.","id":"Jati solid,\ntanpa rasa kuno."},"sub":{"en":"Grade-A Perhutani heartwood, kiln-dried to 10–12% moisture content. Built in Jepara with zero veneer, MDF, or ornate carvings.","id":"Jati teras Perhutani Grade-A, oven 10–12% kadar air agar stabil di ruang ber-AC. Dikerjakan di Jepara tanpa veneer, MDF, atau ukiran."},"facts":{"en":["PERHUTANI GRADE-A · 10–12% MC","ZERO VENEER OR MDF","DIRECT FROM JEPARA · 3–4 WKS"],"id":["JATI PERHUTANI · OVEN 10–12% MC","TANPA VENEER / MDF","LANGSUNG DARI JEPARA · 3–4 MGG"]}}'::jsonb
  )
on conflict (key) do nothing;


-- ============================================================================
-- 7. Product Comments & Studio Replies
-- ============================================================================
create table if not exists public.product_comments (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  author_name text not null check (char_length(trim(author_name)) between 1 and 80),
  author_role text not null default 'Question',
  body text not null check (char_length(trim(body)) between 2 and 1200),
  studio_reply text not null default '',
  replied_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_product_comments_product_id
  on public.product_comments (product_id, created_at desc);

alter table public.product_comments enable row level security;

drop policy if exists "Public can read comments" on public.product_comments;
create policy "Public can read comments"
  on public.product_comments for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can post comments" on public.product_comments;
create policy "Public can post comments"
  on public.product_comments for insert
  to anon, authenticated
  with check (studio_reply = '' and replied_at is null);

drop policy if exists "Admin can reply to comments" on public.product_comments;
create policy "Admin can reply to comments"
  on public.product_comments for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin can delete comments" on public.product_comments;
create policy "Admin can delete comments"
  on public.product_comments for delete
  to authenticated
  using (true);
