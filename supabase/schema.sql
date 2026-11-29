-- Anushthan Supabase Postgres Schema
-- Run once in Supabase Dashboard -> SQL Editor

-- 1. Orders (Single standard delivery + Google Maps coordinates)
create table if not exists public.anushthan_orders (
  id text primary key,
  created_at timestamptz not null default now(),
  customer_name text not null,
  phone text not null,
  address text not null,
  lat numeric(10,6),
  lng numeric(10,6),
  pooja_id text not null,
  pooja_name text not null,
  region text not null default 'all',
  bundle_tier text not null default 'sampoorna',
  nitya_subscription boolean not null default false,
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(10,2) not null default 0,
  delivery_fee numeric(10,2) not null default 0,
  subscription_discount numeric(10,2) not null default 0,
  total numeric(10,2) not null default 0,
  gross_margin_pct numeric(5,2) not null default 50.0,
  status_stage text not null default 'dry_kitted'
    check (status_stage in ('dry_kitted', 'mandi_sourced', 'dairy_injected', 'out_for_muhurat'))
);

create index if not exists idx_anushthan_orders_created_at
  on public.anushthan_orders (created_at desc);

create index if not exists idx_anushthan_orders_stage
  on public.anushthan_orders (status_stage);

-- 2. Inventory Stock
create table if not exists public.anushthan_stock (
  item_id text primary key,
  name text not null,
  hindi_name text not null,
  freshness_tier text not null check (freshness_tier in ('dry_core', 'chilled_dairy', 'mandi_fresh')),
  warehouse_id text not null,
  qty_on_hand integer not null default 0 check (qty_on_hand >= 0),
  reorder_point integer not null default 15,
  unit text not null,
  cost_price numeric(10,2) not null default 0,
  price numeric(10,2) not null default 0,
  updated_at timestamptz not null default now()
);

create index if not exists idx_anushthan_stock_warehouse
  on public.anushthan_stock (warehouse_id);

-- 3. Warehouses & Dark Pods
create table if not exists public.anushthan_warehouses (
  id text primary key,
  name text not null,
  city text not null,
  type text not null,
  capacity_pct integer not null default 60,
  cold_room_temp_c integer not null default 4,
  active_pickers integer not null default 5,
  active_riders integer not null default 8,
  sku_count integer not null default 20,
  status text not null default 'live' check (status in ('live', 'surge', 'maintenance'))
);

-- 4. Mandi & Artisan Vendors
create table if not exists public.anushthan_vendors (
  id text primary key,
  name text not null,
  category text not null,
  dispatch_window text not null,
  payable_amount numeric(10,2) not null default 0,
  reliability_pct integer not null default 98,
  status text not null default 'scheduled' check (status in ('scheduled', 'dispatched', 'settled'))
);

-- 5. Nearby Pandits Directory
create table if not exists public.anushthan_pandits (
  id text primary key,
  name text not null,
  hindi_name text not null,
  specialty text not null,
  languages text[] not null default '{}',
  distance_km numeric(4,1) not null default 1.5,
  rating numeric(3,1) not null default 4.9,
  dakshina numeric(10,2) not null default 1100,
  phone text not null,
  city text not null default 'Noida / NCR',
  available boolean not null default true
);

-- 6. Pandit Bookings
create table if not exists public.anushthan_pandit_bookings (
  id text primary key,
  created_at timestamptz not null default now(),
  pandit_id text not null references public.anushthan_pandits(id),
  pandit_name text not null,
  customer_name text not null,
  phone text not null,
  address text not null,
  lat numeric(10,6),
  lng numeric(10,6),
  pooja_name text not null,
  booking_date text not null,
  dakshina numeric(10,2) not null default 1100,
  status text not null default 'confirmed' check (status in ('confirmed', 'en_route', 'completed'))
);

create index if not exists idx_anushthan_pandit_bookings_created_at
  on public.anushthan_pandit_bookings (created_at desc);

-- 7. B2B Bulk Quick-Commerce Supply (Blinkit / Zepto / Instamart)
create table if not exists public.anushthan_b2b_bulk (
  id text primary key,
  partner_name text not null,
  sku_bundle text not null,
  cartons integer not null default 20,
  units_per_carton integer not null default 24,
  wholesale_price numeric(10,2) not null default 0,
  margin_pct numeric(5,2) not null default 38.0,
  status text not null default 'ready' check (status in ('ready', 'dispatched', 'delivered'))
);

-- Enable Row Level Security on all public tables
alter table public.anushthan_orders enable row level security;
alter table public.anushthan_stock enable row level security;
alter table public.anushthan_warehouses enable row level security;
alter table public.anushthan_vendors enable row level security;
alter table public.anushthan_pandits enable row level security;
alter table public.anushthan_pandit_bookings enable row level security;
alter table public.anushthan_b2b_bulk enable row level security;

-- Least-privilege grants for Data API (anon + authenticated)
grant usage on schema public to anon, authenticated;
grant select, insert, update on public.anushthan_orders to anon, authenticated;
grant select, insert, update on public.anushthan_stock to anon, authenticated;
grant select, insert, update on public.anushthan_warehouses to anon, authenticated;
grant select, insert, update on public.anushthan_vendors to anon, authenticated;
grant select, insert, update on public.anushthan_pandits to anon, authenticated;
grant select, insert, update on public.anushthan_pandit_bookings to anon, authenticated;
grant select, insert, update on public.anushthan_b2b_bulk to anon, authenticated;

-- RLS Policies
create policy "anushthan_orders_select" on public.anushthan_orders for select to anon, authenticated using (true);
create policy "anushthan_orders_insert" on public.anushthan_orders for insert to anon, authenticated with check (true);
create policy "anushthan_orders_update" on public.anushthan_orders for update to anon, authenticated using (true) with check (true);

create policy "anushthan_stock_select" on public.anushthan_stock for select to anon, authenticated using (true);
create policy "anushthan_stock_insert" on public.anushthan_stock for insert to anon, authenticated with check (true);
create policy "anushthan_stock_update" on public.anushthan_stock for update to anon, authenticated using (true) with check (true);

create policy "anushthan_warehouses_select" on public.anushthan_warehouses for select to anon, authenticated using (true);
create policy "anushthan_warehouses_insert" on public.anushthan_warehouses for insert to anon, authenticated with check (true);
create policy "anushthan_warehouses_update" on public.anushthan_warehouses for update to anon, authenticated using (true) with check (true);

create policy "anushthan_vendors_select" on public.anushthan_vendors for select to anon, authenticated using (true);
create policy "anushthan_vendors_insert" on public.anushthan_vendors for insert to anon, authenticated with check (true);
create policy "anushthan_vendors_update" on public.anushthan_vendors for update to anon, authenticated using (true) with check (true);

create policy "anushthan_pandits_select" on public.anushthan_pandits for select to anon, authenticated using (true);
create policy "anushthan_pandits_insert" on public.anushthan_pandits for insert to anon, authenticated with check (true);
create policy "anushthan_pandits_update" on public.anushthan_pandits for update to anon, authenticated using (true) with check (true);

create policy "anushthan_pandit_bookings_select" on public.anushthan_pandit_bookings for select to anon, authenticated using (true);
create policy "anushthan_pandit_bookings_insert" on public.anushthan_pandit_bookings for insert to anon, authenticated with check (true);
create policy "anushthan_pandit_bookings_update" on public.anushthan_pandit_bookings for update to anon, authenticated using (true) with check (true);

create policy "anushthan_b2b_bulk_select" on public.anushthan_b2b_bulk for select to anon, authenticated using (true);
create policy "anushthan_b2b_bulk_insert" on public.anushthan_b2b_bulk for insert to anon, authenticated with check (true);
create policy "anushthan_b2b_bulk_update" on public.anushthan_b2b_bulk for update to anon, authenticated using (true) with check (true);
