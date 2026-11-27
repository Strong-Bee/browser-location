import { describe, expect, it, vi } from "vitest";
import { getPermissionState } from "../src";

describe("permission state", () => {
  it("returns unsupported when Permissions API is unavailable", async () => {
    const original = Object.getOwnPropertyDescriptor(navigator, "permissions");
    Object.defineProperty(navigator, "permissions", { configurable: true, value: undefined });
    await expect(getPermissionState()).resolves.toBe("unsupported");
    if (original) Object.defineProperty(navigator, "permissions", original);
  });

  it("returns the browser permission state", async () => {
    const query = vi.fn().mockResolvedValue({ state: "prompt" });
    const original = Object.getOwnPropertyDescriptor(navigator, "permissions");
    Object.defineProperty(navigator, "permissions", {
      configurable: true, value: { query }
    });
    await expect(getPermissionState()).resolves.toBe("prompt");
    if (original) Object.defineProperty(navigator, "permissions", original);
    else Reflect.deleteProperty(navigator, "permissions");
  });
});
