create extension if not exists pgcrypto;

create type public.staff_role as enum (
  'owner',
  'administrator',
  'manager',
  'cashier',
  'inventory_officer',
  'accountant',
  'delivery_staff'
);

create type public.sale_status as enum ('completed', 'voided', 'returned', 'exchanged');
create type public.payment_method as enum ('cash', 'manual_bank_transfer', 'cod');
create type public.outbox_status as enum ('queued', 'processing', 'sent', 'delivered', 'failed', 'cancelled');

create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  default_currency char(3) not null default 'LKR',
  reservation_expiry_hours integer not null default 48,
  sms_enabled boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.branches (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  code text not null,
  name text not null,
  city text not null,
  created_at timestamptz not null default now(),
  unique (tenant_id, code)
);

create table public.registers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  code text not null,
  name text not null,
  device_id text not null,
  created_at timestamptz not null default now(),
  unique (tenant_id, code),
  unique (tenant_id, device_id)
);

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null,
  email text not null,
  display_name text not null,
  role public.staff_role not null,
  created_at timestamptz not null default now(),
  unique (tenant_id, user_id)
);

create table public.branch_assignments (
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  membership_id uuid not null references public.memberships(id) on delete cascade,
  primary key (tenant_id, branch_id, membership_id)
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  sku text not null,
  name text not null,
  category text not null,
  brand text not null,
  unit text not null,
  price_minor integer not null check (price_minor >= 0),
  cost_minor integer not null check (cost_minor >= 0),
  currency char(3) not null default 'LKR',
  low_stock_threshold integer not null default 0,
  created_at timestamptz not null default now(),
  unique (tenant_id, sku)
);

create table public.product_barcodes (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  barcode text not null,
  unique (tenant_id, barcode)
);

create table public.inventory_balances (
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  location text not null default 'main',
  quantity integer not null default 0 check (quantity >= 0),
  reserved_quantity integer not null default 0 check (reserved_quantity >= 0),
  primary key (tenant_id, branch_id, product_id, location),
  check (reserved_quantity <= quantity)
);

create table public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity_delta integer not null,
  reason text not null,
  source text not null,
  created_at timestamptz not null default now()
);

create table public.suppliers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null,
  phone text not null,
  email text not null,
  unique (tenant_id, name)
);

create table public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  supplier_id uuid not null references public.suppliers(id),
  branch_id uuid not null references public.branches(id),
  status text not null,
  supplier_reference text not null,
  total_minor integer not null check (total_minor >= 0),
  currency char(3) not null default 'LKR',
  unique (tenant_id, supplier_id, supplier_reference)
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null,
  phone text not null,
  consent_sms boolean not null default false,
  unsubscribed_sms boolean not null default false,
  notes text not null default '',
  unique (tenant_id, phone)
);

create table public.shifts (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id),
  register_id uuid not null references public.registers(id),
  cashier_membership_id uuid not null references public.memberships(id),
  status text not null check (status in ('open', 'closed')),
  opening_cash_minor integer not null,
  closing_cash_minor integer,
  variance_minor integer,
  opened_at timestamptz not null default now()
);

create table public.sales (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id),
  register_id uuid not null references public.registers(id),
  shift_id uuid not null references public.shifts(id),
  customer_id uuid references public.customers(id),
  status public.sale_status not null default 'completed',
  payment_method public.payment_method not null,
  subtotal_minor integer not null,
  discount_minor integer not null default 0,
  total_minor integer not null,
  currency char(3) not null default 'LKR',
  idempotency_key text not null,
  receipt_number text not null,
  created_at timestamptz not null default now(),
  unique (tenant_id, idempotency_key),
  unique (tenant_id, receipt_number)
);

create table public.sale_lines (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  sale_id uuid not null references public.sales(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  unit_price_minor integer not null,
  line_total_minor integer not null
);

create table public.reservations (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id),
  customer_id uuid not null references public.customers(id),
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  status text not null,
  expires_at timestamptz not null
);

create table public.cod_orders (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  sale_id uuid not null references public.sales(id),
  status text not null,
  address text not null,
  delivery_fee_minor integer not null default 0,
  assigned_membership_id uuid references public.memberships(id)
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id),
  category text not null,
  description text not null,
  amount_minor integer not null check (amount_minor >= 0),
  currency char(3) not null default 'LKR',
  created_at timestamptz not null default now()
);

create table public.notification_outbox (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  event text not null,
  channel text not null default 'sms',
  status public.outbox_status not null default 'queued',
  recipient text not null,
  template_key text not null,
  attempts integer not null default 0,
  idempotency_key text not null,
  sanitized_provider_log jsonb not null default '{}'::jsonb,
  unique (tenant_id, idempotency_key)
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  actor_membership_id uuid references public.memberships(id),
  action text not null,
  target text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index on public.products (tenant_id, name);
create index on public.inventory_balances (tenant_id, branch_id);
create index on public.stock_movements (tenant_id, branch_id, product_id, created_at);
create index on public.sales (tenant_id, branch_id, created_at);
create index on public.notification_outbox (tenant_id, status, event);

create or replace function public.current_tenant_ids()
returns setof uuid
language sql
stable
security definer
set search_path = public
as $$
  select tenant_id from public.memberships where user_id = auth.uid()
$$;

create or replace function public.can_access_branch(branch uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.branch_assignments ba
    join public.memberships m on m.id = ba.membership_id
    where ba.branch_id = branch and m.user_id = auth.uid()
  )
$$;

alter table public.tenants enable row level security;
alter table public.branches enable row level security;
alter table public.registers enable row level security;
alter table public.memberships enable row level security;
alter table public.branch_assignments enable row level security;
alter table public.products enable row level security;
alter table public.product_barcodes enable row level security;
alter table public.inventory_balances enable row level security;
alter table public.stock_movements enable row level security;
alter table public.suppliers enable row level security;
alter table public.purchase_orders enable row level security;
alter table public.customers enable row level security;
alter table public.shifts enable row level security;
alter table public.sales enable row level security;
alter table public.sale_lines enable row level security;
alter table public.reservations enable row level security;
alter table public.cod_orders enable row level security;
alter table public.expenses enable row level security;
alter table public.notification_outbox enable row level security;
alter table public.audit_logs enable row level security;

create policy tenant_member_select on public.tenants for select using (id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.branches for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.registers for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.memberships for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.branch_assignments for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.products for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.product_barcodes for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.suppliers for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.purchase_orders for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.customers for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.sales for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.sale_lines for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.notification_outbox for select using (tenant_id in (select public.current_tenant_ids()));
create policy tenant_rows_select on public.audit_logs for select using (tenant_id in (select public.current_tenant_ids()));

create policy branch_rows_select on public.inventory_balances for select using (
  tenant_id in (select public.current_tenant_ids()) and public.can_access_branch(branch_id)
);
create policy branch_rows_select on public.stock_movements for select using (
  tenant_id in (select public.current_tenant_ids()) and public.can_access_branch(branch_id)
);
create policy branch_rows_select on public.shifts for select using (
  tenant_id in (select public.current_tenant_ids()) and public.can_access_branch(branch_id)
);
create policy branch_rows_select on public.reservations for select using (
  tenant_id in (select public.current_tenant_ids()) and public.can_access_branch(branch_id)
);
create policy branch_rows_select on public.cod_orders for select using (tenant_id in (select public.current_tenant_ids()));
create policy branch_rows_select on public.expenses for select using (
  tenant_id in (select public.current_tenant_ids()) and public.can_access_branch(branch_id)
);

create policy service_insert_audit on public.audit_logs for insert with check (tenant_id is not null);
create policy service_insert_outbox on public.notification_outbox for insert with check (tenant_id is not null);
