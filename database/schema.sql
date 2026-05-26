-- Enable UUID support
create extension if not exists "pgcrypto";

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  password_hash text not null,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category_id uuid references categories(id) on delete set null,
  price numeric(12, 2) not null check (price >= 0),
  quantity integer not null default 0 check (quantity >= 0),
  supplier text not null,
  barcode text,
  created_at timestamptz not null default now()
);

create index if not exists idx_products_name on products(name);
create index if not exists idx_products_barcode on products(barcode);
create index if not exists idx_products_quantity on products(quantity);

create table if not exists bills (
  id uuid primary key default gen_random_uuid(),
  bill_number text unique not null,
  customer_name text not null,
  subtotal numeric(12, 2) not null check (subtotal >= 0),
  gst numeric(12, 2) not null check (gst >= 0),
  grand_total numeric(12, 2) not null check (grand_total >= 0),
  item_count integer not null default 0,
  created_by uuid references users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_bills_created_at on bills(created_at desc);

create table if not exists bill_items (
  id uuid primary key default gen_random_uuid(),
  bill_id uuid not null references bills(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  price numeric(12, 2) not null check (price >= 0),
  line_total numeric(12, 2) not null check (line_total >= 0)
);

create index if not exists idx_bill_items_bill_id on bill_items(bill_id);

create or replace view low_stock_products as
select
  p.id,
  p.name,
  p.quantity,
  c.name as category
from products p
left join categories c on c.id = p.category_id
where p.quantity < 5
order by p.quantity asc, p.name asc;
