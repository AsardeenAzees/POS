import { describe, expect, it } from "vitest";

import {
  checkout,
  computeInventoryAvailable,
  demoCredentials,
  formatMoney,
  getDashboardMetrics,
  getLowStockRows,
  getReportSummary,
  hasPermission,
  money,
  normalizeSriLankanPhone,
} from "./index";
import { demoDataset } from "./seed";

describe("permissions", () => {
  it("allows manager returns and denies cashier voids", () => {
    const manager = demoDataset.users.find((user) => user.role === "manager");
    const cashier = demoDataset.users.find((user) => user.role === "cashier");

    if (manager === undefined || cashier === undefined) {
      throw new Error("Seed users are missing.");
    }

    expect(hasPermission(manager, "sales:return")).toBe(true);
    expect(hasPermission(cashier, "sales:void")).toBe(false);
  });
});

describe("money and phone utilities", () => {
  it("formats LKR minor units and rejects fractional money", () => {
    const formatted = formatMoney(money(123450));
    expect(formatted).toContain("LKR");
    expect(formatted).toContain("1,234.50");
    expect(() => money(1.5)).toThrow("integer minor units");
  });

  it("normalizes Sri Lankan phone numbers", () => {
    expect(normalizeSriLankanPhone("071 234 5678")).toBe("+94712345678");
    expect(normalizeSriLankanPhone("+94 77 123 4567")).toBe("+94771234567");
  });
});

describe("inventory and reporting", () => {
  it("computes available stock and low stock rows", () => {
    expect(
      computeInventoryAvailable({
        branchId: "b",
        productId: "p",
        location: "A",
        quantity: 10,
        reservedQuantity: 3,
      }),
    ).toBe(7);
    expect(getLowStockRows(demoDataset).map((row) => row.productId)).toContain("prod-calculator");
  });

  it("builds dashboard and report metrics from persisted-like data", () => {
    expect(getDashboardMetrics(demoDataset)).toMatchObject({
      activeReservations: 1,
      openShiftCount: 1,
      queuedNotifications: 1,
    });
    expect(getReportSummary(demoDataset).totalSales.amountMinor).toBe(228000);
  });
});

describe("checkout", () => {
  it("commits sale, stock movement, outbox, and audit records atomically", () => {
    const next = checkout(demoDataset, {
      branchId: "branch-colombo",
      registerId: "reg-col-1",
      shiftId: "shift-col-open",
      cashierId: "user-cashier",
      customerId: "customer-dilini",
      paymentMethod: "cash",
      items: [{ productId: "prod-pen-blue", quantity: 2 }],
      discountMinor: 0,
      idempotencyKey: "unit-checkout-001",
    });

    expect(next.sales).toHaveLength(demoDataset.sales.length + 1);
    expect(next.stockMovements.at(-1)?.reason).toBe("sale");
    expect(next.outbox.at(-1)?.status).toBe("queued");
    expect(next.auditLogs.at(-1)?.action).toBe("sale.completed");
    expect(
      next.inventory.find(
        (row) => row.branchId === "branch-colombo" && row.productId === "prod-pen-blue",
      )?.quantity,
    ).toBe(418);
  });

  it("is idempotent for repeated checkout keys", () => {
    const once = checkout(demoDataset, {
      branchId: "branch-colombo",
      registerId: "reg-col-1",
      shiftId: "shift-col-open",
      cashierId: "user-cashier",
      paymentMethod: "cash",
      items: [{ productId: "prod-pen-blue", quantity: 1 }],
      discountMinor: 0,
      idempotencyKey: "unit-checkout-002",
    });
    const twice = checkout(once, {
      branchId: "branch-colombo",
      registerId: "reg-col-1",
      shiftId: "shift-col-open",
      cashierId: "user-cashier",
      paymentMethod: "cash",
      items: [{ productId: "prod-pen-blue", quantity: 1 }],
      discountMinor: 0,
      idempotencyKey: "unit-checkout-002",
    });

    expect(twice.sales).toHaveLength(once.sales.length);
  });

  it("prevents negative stock", () => {
    expect(() =>
      checkout(demoDataset, {
        branchId: "branch-colombo",
        registerId: "reg-col-1",
        shiftId: "shift-col-open",
        cashierId: "user-cashier",
        paymentMethod: "cash",
        items: [{ productId: "prod-calculator", quantity: 99 }],
        discountMinor: 0,
        idempotencyKey: "unit-checkout-003",
      }),
    ).toThrow("Insufficient stock");
  });
});

describe("demo credentials", () => {
  it("documents dev-only role users", () => {
    expect(demoCredentials.map((credential) => credential.role)).toEqual([
      "owner",
      "manager",
      "cashier",
    ]);
  });
});
