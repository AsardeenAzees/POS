begin;

select plan(4);

select has_table('public', 'tenants', 'tenants table exists');
select has_table('public', 'inventory_balances', 'inventory table exists');
select policies_are('public', 'products', array['tenant_rows_select']);
select policies_are('public', 'inventory_balances', array['branch_rows_select']);

select * from finish();

rollback;
