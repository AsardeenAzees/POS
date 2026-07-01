import {
  demoCredentials,
  formatMoney,
  getDashboardMetrics,
  getLowStockRows,
  getReportSummary,
  rolePermissions,
} from "@pos/domain";
import { demoDataset } from "@pos/domain/seed";

const dashboard = getDashboardMetrics(demoDataset);
const report = getReportSummary(demoDataset);
const lowStockRows = getLowStockRows(demoDataset);

const navItems = [
  "Dashboard",
  "POS",
  "Inventory",
  "Purchasing",
  "Customers",
  "Reservations",
  "COD & Delivery",
  "Expenses",
  "Reports",
  "Settings",
];

export default function HomePage() {
  const colombo = demoDataset.branches.find((branch) => branch.id === "branch-colombo");
  const register = demoDataset.registers.find((item) => item.branchId === colombo?.id);
  const cashier = demoDataset.users.find((user) => user.role === "cashier");

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="brand-block">
          <span className="brand-mark">LB</span>
          <div>
            <strong>{demoDataset.tenant.name}</strong>
            <span>Local MVP</span>
          </div>
        </div>
        <nav>
          {navItems.map((item) => (
            <a
              href={`#${item.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}`}
              key={item}
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Tenant / branch / register</p>
            <h1>Retail POS operations</h1>
          </div>
          <div className="context-strip" aria-label="Current context">
            <span>{colombo?.name}</span>
            <span>{register?.code}</span>
            <span>{cashier?.name}</span>
            <span>Online</span>
          </div>
        </header>

        <section className="metric-grid" id="dashboard" aria-label="Dashboard metrics">
          <Metric label="Sales today" value={formatMoney(dashboard.salesToday)} tone="green" />
          <Metric label="Open shifts" value={String(dashboard.openShiftCount)} />
          <Metric label="Low stock" value={String(dashboard.lowStockCount)} tone="amber" />
          <Metric label="Queued SMS" value={String(dashboard.queuedNotifications)} />
          <Metric label="Reservations" value={String(dashboard.activeReservations)} />
          <Metric label="COD delivery" value={String(dashboard.codInDelivery)} />
        </section>

        <section className="split-grid">
          <article className="panel pos-panel" id="pos">
            <PanelTitle eyebrow="Fast checkout" title="Cashier POS" />
            <div className="scanner-box">
              <span>Keyboard barcode capture</span>
              <strong>4791001000011</strong>
            </div>
            <div className="cart-table" role="table" aria-label="Current cart">
              {demoDataset.sales[0]?.lines.map((line) => {
                const product = demoDataset.products.find((item) => item.id === line.productId);
                return (
                  <div className="cart-row" role="row" key={line.productId}>
                    <span>{product?.name}</span>
                    <span>{line.quantity}</span>
                    <strong>{formatMoney(line.lineTotal)}</strong>
                  </div>
                );
              })}
            </div>
            <div className="checkout-summary">
              <span>Receipt {demoDataset.sales[0]?.receiptNumber}</span>
              <strong>
                {formatMoney(demoDataset.sales[0]?.total ?? { amountMinor: 0, currency: "LKR" })}
              </strong>
            </div>
            <div className="button-row">
              <button type="button">Cash</button>
              <button type="button">Bank transfer</button>
              <button type="button">COD</button>
              <button type="button">Print receipt</button>
            </div>
          </article>

          <article className="panel" id="inventory">
            <PanelTitle eyebrow="Inventory" title="Stock health" />
            <DataTable
              headers={["Product", "Branch", "Available", "Status"]}
              rows={lowStockRows.map((row) => {
                const product = demoDataset.products.find((item) => item.id === row.productId);
                const branch = demoDataset.branches.find((item) => item.id === row.branchId);
                return [
                  product?.name ?? row.productId,
                  branch?.code ?? row.branchId,
                  String(row.quantity - row.reservedQuantity),
                  "Review",
                ];
              })}
            />
          </article>
        </section>

        <section className="split-grid">
          <article className="panel" id="purchasing">
            <PanelTitle eyebrow="Purchasing" title="Supplier orders" />
            <DataTable
              headers={["PO", "Supplier", "Status", "Total"]}
              rows={demoDataset.purchaseOrders.map((order) => {
                const supplier = demoDataset.suppliers.find((item) => item.id === order.supplierId);
                return [
                  order.id.toUpperCase(),
                  supplier?.name ?? order.supplierId,
                  order.status,
                  formatMoney(order.total),
                ];
              })}
            />
          </article>

          <article className="panel" id="customers">
            <PanelTitle eyebrow="Customers" title="Reservations and COD" />
            <DataTable
              headers={["Customer", "Phone", "SMS", "Notes"]}
              rows={demoDataset.customers.map((customer) => [
                customer.name,
                customer.phone,
                customer.consentSms && !customer.unsubscribedSms ? "Allowed" : "Blocked",
                customer.notes,
              ])}
            />
          </article>
        </section>

        <section className="split-grid">
          <article className="panel" id="cod-and-delivery">
            <PanelTitle eyebrow="Delivery" title="COD workflow" />
            <DataTable
              headers={["Order", "Status", "Address", "Fee"]}
              rows={demoDataset.codOrders.map((order) => [
                order.id.toUpperCase(),
                order.status.replaceAll("_", " "),
                order.address,
                formatMoney(order.deliveryFee),
              ])}
            />
          </article>

          <article className="panel" id="reports">
            <PanelTitle eyebrow="Reports" title="Persisted data summary" />
            <div className="report-list">
              <ReportItem label="Sales" value={formatMoney(report.totalSales)} />
              <ReportItem label="Expenses" value={formatMoney(report.expenses)} />
              <ReportItem label="Stock valuation" value={formatMoney(report.stockValue)} />
              <ReportItem label="Audit events" value={String(demoDataset.auditLogs.length)} />
            </div>
          </article>
        </section>

        <section className="split-grid">
          <article className="panel" id="settings">
            <PanelTitle eyebrow="Security" title="Roles and permissions" />
            <DataTable
              headers={["User", "Role", "Branches", "Permissions"]}
              rows={demoDataset.users.map((user) => [
                user.name,
                user.role.replaceAll("_", " "),
                String(user.branchIds.length),
                String(rolePermissions[user.role].length),
              ])}
            />
          </article>

          <article className="panel">
            <PanelTitle eyebrow="Local setup" title="Dev-only access" />
            <DataTable
              headers={["Email", "Role", "Password"]}
              rows={demoCredentials.map((credential) => [
                credential.email,
                credential.role,
                credential.password,
              ])}
            />
            <p className="panel-note">
              These are fictional local seed credentials only. No production secrets are included.
            </p>
          </article>
        </section>

        <footer className="status-footer">
          <span>PWA ready</span>
          <span>Offline queue: {demoDataset.offlineQueue[0]?.unsyncedCount ?? 0}</span>
          <span>Last sync: {demoDataset.offlineQueue[0]?.lastSyncAt ?? "Never"}</span>
          <span>SMS provider: mock only</span>
        </footer>
      </section>
    </main>
  );
}

type MetricProps = Readonly<{
  label: string;
  value: string;
  tone?: "green" | "amber";
}>;

function Metric({ label, value, tone }: MetricProps) {
  return (
    <article className={`metric ${tone ?? ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

type PanelTitleProps = Readonly<{
  eyebrow: string;
  title: string;
}>;

function PanelTitle({ eyebrow, title }: PanelTitleProps) {
  return (
    <div className="panel-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

type DataTableProps = Readonly<{
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}>;

function DataTable({ headers, rows }: DataTableProps) {
  return (
    <div className="data-table" role="table">
      <div className="table-row table-head" role="row">
        {headers.map((header) => (
          <span role="columnheader" key={header}>
            {header}
          </span>
        ))}
      </div>
      {rows.map((row) => (
        <div className="table-row" role="row" key={row.join("|")}>
          {row.map((cell) => (
            <span role="cell" key={cell}>
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

type ReportItemProps = Readonly<{
  label: string;
  value: string;
}>;

function ReportItem({ label, value }: ReportItemProps) {
  return (
    <div className="report-item">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
