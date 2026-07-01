insert into public.tenants (id, name, default_currency, reservation_expiry_hours, sms_enabled)
values ('00000000-0000-4000-8000-000000000001', 'Lanka Books & Stationery', 'LKR', 48, true);

insert into public.branches (id, tenant_id, code, name, city)
values
  ('00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000001', 'COL', 'Colombo Fort', 'Colombo'),
  ('00000000-0000-4000-8000-000000000102', '00000000-0000-4000-8000-000000000001', 'KAN', 'Kandy City', 'Kandy'),
  ('00000000-0000-4000-8000-000000000103', '00000000-0000-4000-8000-000000000001', 'GAL', 'Galle Market', 'Galle');

insert into public.products (id, tenant_id, sku, name, category, brand, unit, price_minor, cost_minor, low_stock_threshold)
values
  ('00000000-0000-4000-8000-000000001001', '00000000-0000-4000-8000-000000000001', 'BK-ATL-001', 'Atlas Exercise Book 120 Page', 'Exercise Books', 'Atlas', 'each', 42000, 30000, 25),
  ('00000000-0000-4000-8000-000000001002', '00000000-0000-4000-8000-000000000001', 'ST-PEN-001', 'Blue Ballpoint Pen', 'Stationery', 'Linc', 'each', 12000, 7500, 100),
  ('00000000-0000-4000-8000-000000001003', '00000000-0000-4000-8000-000000000001', 'EL-CAL-991', 'Scientific Calculator', 'Electronics', 'Casio', 'each', 645000, 520000, 6);

insert into public.inventory_balances (tenant_id, branch_id, product_id, location, quantity, reserved_quantity)
values
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000001001', 'A1', 160, 8),
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000001002', 'C1', 420, 0),
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000001003', 'E1', 7, 1);
