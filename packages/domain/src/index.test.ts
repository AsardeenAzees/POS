import { describe, expect, it } from "vitest";

import { getDomainPackageInfo } from "./index";

describe("getDomainPackageInfo", () => {
  it("identifies the domain package without implementing POS rules", () => {
    expect(getDomainPackageInfo()).toEqual({
      packageName: "@pos/domain",
      layer: "domain",
    });
  });
});
