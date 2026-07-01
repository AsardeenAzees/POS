import { describe, expect, it } from "vitest";

import { createPackageIdentity } from "./index";

describe("createPackageIdentity", () => {
  it("creates a package identity", () => {
    expect(createPackageIdentity("@pos/shared")).toEqual({
      name: "@pos/shared",
    });
  });

  it("rejects blank package names", () => {
    expect(() => createPackageIdentity(" ")).toThrow("required");
  });
});
