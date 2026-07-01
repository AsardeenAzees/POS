import { z } from "zod";

export const roleSchema = z.enum([
  "owner",
  "administrator",
  "manager",
  "cashier",
  "inventory_officer",
  "accountant",
  "delivery_staff",
]);

export type Role = z.infer<typeof roleSchema>;

export type Permission =
  | "dashboard:view"
  | "products:manage"
  | "inventory:manage"
  | "purchasing:manage"
  | "pos:sell"
  | "sales:return"
  | "sales:void"
  | "customers:manage"
  | "delivery:manage"
  | "expenses:manage"
  | "reports:view"
  | "settings:manage"
  | "sms:manage";

export type Money = Readonly<{
  amountMinor: number;
  currency: "LKR";
}>;

export type Tenant = Readonly<{
  id: string;
  name: string;
  defaultCurrency: "LKR";
  reservationExpiryHours: number;
  smsEnabled: boolean;
}>;

export type Branch = Readonly<{
  id: string;
  tenantId: string;
  code: string;
  name: string;
  city: string;
}>;

export type Register = Readonly<{
  id: string;
  branchId: string;
  code: string;
  name: string;
  deviceId: string;
}>;

export type StaffUser = Readonly<{
  id: string;
  tenantId: string;
  email: string;
  name: string;
  role: Role;
  branchIds: readonly string[];
}>;

export type Product = Readonly<{
  id: string;
  tenantId: string;
  sku: string;
  name: string;
  category: string;
  brand: string;
  unit: string;
  barcodes: readonly string[];
  price: Money;
  cost: Money;
  lowStockThreshold: number;
}>;

export type InventoryBalance = Readonly<{
  branchId: string;
  productId: string;
  location: string;
  quantity: number;
  reservedQuantity: number;
}>;

export type StockMovement = Readonly<{
  id: string;
  tenantId: string;
  branchId: string;
  productId: string;
  quantityDelta: number;
  reason:
    | "opening_stock"
    | "purchase_receipt"
    | "sale"
    | "return"
    | "adjustment"
    | "damage_loss"
    | "transfer_out"
    | "transfer_in"
    | "reservation_hold"
    | "reservation_release";
  source: string;
  createdAt: string;
}>;

export type Supplier = Readonly<{
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  email: string;
}>;

export type PurchaseOrder = Readonly<{
  id: string;
  tenantId: string;
  supplierId: string;
  branchId: string;
  status: "draft" | "approved" | "partially_received" | "received" | "cancelled";
  supplierReference: string;
  total: Money;
}>;

export type Customer = Readonly<{
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  consentSms: boolean;
  unsubscribedSms: boolean;
  notes: string;
}>;

export type Shift = Readonly<{
  id: string;
  tenantId: string;
  branchId: string;
  registerId: string;
  cashierId: string;
  status: "open" | "closed";
  openingCash: Money;
  closingCash?: Money;
  variance?: Money;
}>;

export type SaleLine = Readonly<{
  productId: string;
  quantity: number;
  unitPrice: Money;
  lineTotal: Money;
}>;

export type Sale = Readonly<{
  id: string;
  tenantId: string;
  branchId: string;
  registerId: string;
  shiftId: string;
  customerId?: string;
  status: "completed" | "voided" | "returned" | "exchanged";
  paymentMethod: "cash" | "manual_bank_transfer" | "cod";
  lines: readonly SaleLine[];
  subtotal: Money;
  discount: Money;
  total: Money;
  idempotencyKey: string;
  receiptNumber: string;
  createdAt: string;
}>;

export type Reservation = Readonly<{
  id: string;
  tenantId: string;
  branchId: string;
  customerId: string;
  productId: string;
  quantity: number;
  status: "active" | "collected" | "cancelled" | "expired";
  expiresAt: string;
}>;

export type CodOrder = Readonly<{
  id: string;
  tenantId: string;
  saleId: string;
  status:
    | "pending_review"
    | "awaiting_customer_confirmation"
    | "approved"
    | "preparing"
    | "ready_for_dispatch"
    | "out_for_delivery"
    | "delivered"
    | "rejected"
    | "cancelled"
    | "failed_delivery";
  address: string;
  deliveryFee: Money;
  assignedToUserId?: string;
}>;

export type Expense = Readonly<{
  id: string;
  tenantId: string;
  branchId: string;
  category: string;
  description: string;
  amount: Money;
  createdAt: string;
}>;

export type NotificationOutboxItem = Readonly<{
  id: string;
  tenantId: string;
  event: "sale_completed" | "reservation_created" | "cod_status_changed";
  channel: "sms";
  status: "queued" | "processing" | "sent" | "delivered" | "failed" | "cancelled";
  recipient: string;
  templateKey: string;
  attempts: number;
  idempotencyKey: string;
}>;

export type AuditLog = Readonly<{
  id: string;
  tenantId: string;
  actorId: string;
  action: string;
  target: string;
  createdAt: string;
}>;

export type OfflineQueueItem = Readonly<{
  id: string;
  registerId: string;
  idempotencyKey: string;
  unsyncedCount: number;
  lastSyncAt?: string;
  status: "queued" | "retrying" | "conflict" | "synced";
}>;

export type PosDataset = Readonly<{
  tenant: Tenant;
  branches: readonly Branch[];
  registers: readonly Register[];
  users: readonly StaffUser[];
  products: readonly Product[];
  inventory: readonly InventoryBalance[];
  stockMovements: readonly StockMovement[];
  suppliers: readonly Supplier[];
  purchaseOrders: readonly PurchaseOrder[];
  customers: readonly Customer[];
  shifts: readonly Shift[];
  sales: readonly Sale[];
  reservations: readonly Reservation[];
  codOrders: readonly CodOrder[];
  expenses: readonly Expense[];
  outbox: readonly NotificationOutboxItem[];
  auditLogs: readonly AuditLog[];
  offlineQueue: readonly OfflineQueueItem[];
}>;

export type CartItem = Readonly<{
  productId: string;
  quantity: number;
}>;

export type CheckoutInput = Readonly<{
  branchId: string;
  registerId: string;
  shiftId: string;
  cashierId: string;
  customerId?: string;
  paymentMethod: Sale["paymentMethod"];
  items: readonly CartItem[];
  discountMinor: number;
  idempotencyKey: string;
}>;

export const checkoutInputSchema = z.object({
  branchId: z.string().min(1),
  registerId: z.string().min(1),
  shiftId: z.string().min(1),
  cashierId: z.string().min(1),
  customerId: z.string().min(1).optional(),
  paymentMethod: z.enum(["cash", "manual_bank_transfer", "cod"]),
  items: z
    .array(z.object({ productId: z.string().min(1), quantity: z.number().int().positive() }))
    .min(1),
  discountMinor: z.number().int().min(0),
  idempotencyKey: z.string().min(8),
});

export const rolePermissions: Readonly<Record<Role, readonly Permission[]>> = {
  owner: [
    "dashboard:view",
    "products:manage",
    "inventory:manage",
    "purchasing:manage",
    "pos:sell",
    "sales:return",
    "sales:void",
    "customers:manage",
    "delivery:manage",
    "expenses:manage",
    "reports:view",
    "settings:manage",
    "sms:manage",
  ],
  administrator: [
    "dashboard:view",
    "products:manage",
    "inventory:manage",
    "purchasing:manage",
    "pos:sell",
    "sales:return",
    "sales:void",
    "customers:manage",
    "delivery:manage",
    "expenses:manage",
    "reports:view",
    "settings:manage",
    "sms:manage",
  ],
  manager: [
    "dashboard:view",
    "products:manage",
    "inventory:manage",
    "purchasing:manage",
    "pos:sell",
    "sales:return",
    "sales:void",
    "customers:manage",
    "delivery:manage",
    "expenses:manage",
    "reports:view",
  ],
  cashier: ["dashboard:view", "pos:sell", "customers:manage"],
  inventory_officer: ["dashboard:view", "products:manage", "inventory:manage", "purchasing:manage"],
  accountant: ["dashboard:view", "expenses:manage", "reports:view"],
  delivery_staff: ["dashboard:view", "delivery:manage"],
};

export const money = (amountMinor: number): Money => {
  if (!Number.isInteger(amountMinor)) {
    throw new Error("Money must use integer minor units.");
  }

  return { amountMinor, currency: "LKR" };
};

export const addMoney = (values: readonly Money[]): Money => {
  return money(values.reduce((total, value) => total + value.amountMinor, 0));
};

export const multiplyMoney = (value: Money, multiplier: number): Money => {
  if (!Number.isInteger(multiplier) || multiplier < 0) {
    throw new Error("Quantity must be a non-negative integer.");
  }

  return money(value.amountMinor * multiplier);
};

export const formatMoney = (value: Money): string => {
  return new Intl.NumberFormat("en-LK", {
    currency: value.currency,
    style: "currency",
  }).format(value.amountMinor / 100);
};

export const hasPermission = (user: StaffUser, permission: Permission): boolean => {
  return rolePermissions[user.role].includes(permission);
};

export const normalizeSriLankanPhone = (phone: string): string => {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("94") && digits.length === 11) {
    return `+${digits}`;
  }
  if (digits.startsWith("0") && digits.length === 10) {
    return `+94${digits.slice(1)}`;
  }
  if (digits.length === 9) {
    return `+94${digits}`;
  }
  throw new Error("Invalid Sri Lankan phone number.");
};

export const computeInventoryAvailable = (balance: InventoryBalance): number => {
  return balance.quantity - balance.reservedQuantity;
};

export const getLowStockRows = (dataset: PosDataset): readonly InventoryBalance[] => {
  return dataset.inventory.filter((balance) => {
    const product = dataset.products.find((item) => item.id === balance.productId);
    return product !== undefined && computeInventoryAvailable(balance) <= product.lowStockThreshold;
  });
};

export const calculateCartLines = (
  products: readonly Product[],
  items: readonly CartItem[],
): readonly SaleLine[] => {
  return items.map((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (product === undefined) {
      throw new Error(`Unknown product ${item.productId}.`);
    }
    return {
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: product.price,
      lineTotal: multiplyMoney(product.price, item.quantity),
    };
  });
};

export const checkout = (dataset: PosDataset, rawInput: CheckoutInput): PosDataset => {
  const input = checkoutInputSchema.parse(rawInput);

  if (dataset.sales.some((sale) => sale.idempotencyKey === input.idempotencyKey)) {
    return dataset;
  }

  const cashier = dataset.users.find((user) => user.id === input.cashierId);
  if (cashier === undefined) {
    throw new Error("Cashier is not authorized to sell.");
  }
  if (!hasPermission(cashier, "pos:sell")) {
    throw new Error("Cashier is not authorized to sell.");
  }

  const shift = dataset.shifts.find((candidate) => candidate.id === input.shiftId);
  if (shift?.status !== "open") {
    throw new Error("An open shift is required.");
  }

  const lines = calculateCartLines(dataset.products, input.items);
  const subtotal = addMoney(lines.map((line) => line.lineTotal));
  if (input.discountMinor > subtotal.amountMinor) {
    throw new Error("Discount cannot exceed subtotal.");
  }
  const discount = money(input.discountMinor);
  const total = money(subtotal.amountMinor - discount.amountMinor);

  const nextInventory = dataset.inventory.map((balance) => {
    const line = lines.find((candidate) => candidate.productId === balance.productId);
    if (line === undefined || balance.branchId !== input.branchId) {
      return balance;
    }
    const nextQuantity = balance.quantity - line.quantity;
    if (nextQuantity < balance.reservedQuantity) {
      throw new Error("Insufficient stock for checkout.");
    }
    return {
      ...balance,
      quantity: nextQuantity,
    };
  });

  const createdAt = new Date("2026-07-01T09:00:00.000Z").toISOString();
  const nextSaleNumber = dataset.sales.length + 1;
  const saleId = `sale-${String(nextSaleNumber)}`;
  const sale: Sale = {
    id: saleId,
    tenantId: dataset.tenant.id,
    branchId: input.branchId,
    registerId: input.registerId,
    shiftId: input.shiftId,
    customerId: input.customerId,
    status: "completed",
    paymentMethod: input.paymentMethod,
    lines,
    subtotal,
    discount,
    total,
    idempotencyKey: input.idempotencyKey,
    receiptNumber: `INV-${String(nextSaleNumber).padStart(5, "0")}`,
    createdAt,
  };

  const stockMovements = lines.map<StockMovement>((line, index) => ({
    id: `movement-sale-${String(nextSaleNumber)}-${String(index + 1)}`,
    tenantId: dataset.tenant.id,
    branchId: input.branchId,
    productId: line.productId,
    quantityDelta: -line.quantity,
    reason: "sale",
    source: sale.id,
    createdAt,
  }));

  const notification: NotificationOutboxItem = {
    id: `outbox-${String(dataset.outbox.length + 1)}`,
    tenantId: dataset.tenant.id,
    event: "sale_completed",
    channel: "sms",
    status: dataset.tenant.smsEnabled ? "queued" : "cancelled",
    recipient: input.customerId ?? "walk-in",
    templateKey: "sale_receipt",
    attempts: 0,
    idempotencyKey: `sms-${input.idempotencyKey}`,
  };

  const audit: AuditLog = {
    id: `audit-${String(dataset.auditLogs.length + 1)}`,
    tenantId: dataset.tenant.id,
    actorId: input.cashierId,
    action: "sale.completed",
    target: sale.id,
    createdAt,
  };

  return {
    ...dataset,
    inventory: nextInventory,
    stockMovements: [...dataset.stockMovements, ...stockMovements],
    sales: [...dataset.sales, sale],
    outbox: [...dataset.outbox, notification],
    auditLogs: [...dataset.auditLogs, audit],
  };
};

export const getDashboardMetrics = (dataset: PosDataset) => {
  const completedSales = dataset.sales.filter((sale) => sale.status === "completed");
  return {
    salesToday: addMoney(completedSales.map((sale) => sale.total)),
    openShiftCount: dataset.shifts.filter((shift) => shift.status === "open").length,
    lowStockCount: getLowStockRows(dataset).length,
    queuedNotifications: dataset.outbox.filter((item) => item.status === "queued").length,
    activeReservations: dataset.reservations.filter(
      (reservation) => reservation.status === "active",
    ).length,
    codInDelivery: dataset.codOrders.filter((order) => order.status === "out_for_delivery").length,
  };
};

export const getReportSummary = (dataset: PosDataset) => {
  const completedSales = dataset.sales.filter((sale) => sale.status === "completed");
  return {
    totalSales: addMoney(completedSales.map((sale) => sale.total)),
    expenses: addMoney(dataset.expenses.map((expense) => expense.amount)),
    stockValue: addMoney(
      dataset.inventory.map((balance) => {
        const product = dataset.products.find((item) => item.id === balance.productId);
        return money((product?.cost.amountMinor ?? 0) * balance.quantity);
      }),
    ),
    topProducts: completedSales
      .flatMap((sale) => sale.lines)
      .reduce<Record<string, number>>((totals, line) => {
        totals[line.productId] = (totals[line.productId] ?? 0) + line.quantity;
        return totals;
      }, {}),
  };
};

export const demoCredentials = [
  { email: "owner@lankabooks.demo", password: "DevOnly!Owner123", role: "owner" },
  { email: "manager@lankabooks.demo", password: "DevOnly!Manager123", role: "manager" },
  { email: "cashier@lankabooks.demo", password: "DevOnly!Cashier123", role: "cashier" },
] as const;
