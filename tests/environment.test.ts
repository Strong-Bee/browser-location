import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getBrowserCapabilities,
  getDeviceInfo,
  getEnvironmentInfo,
  getTimezoneInfo
} from "../src";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("environment information", () => {
  it("returns typed device metadata", () => {
    const result = getDeviceInfo();
    expect(result).toHaveProperty("languages");
    expect(Array.isArray(result.languages)).toBe(true);
  });

  it("detects capabilities without requesting location", () => {
    const result = getBrowserCapabilities();
    expect(typeof result.geolocation).toBe("boolean");
    expect(typeof result.permissions).toBe("boolean");
  });

  it("reports the UTC offset with the conventional positive-east sign", () => {
    vi.spyOn(Date.prototype, "getTimezoneOffset").mockReturnValue(-420);

    expect(getTimezoneInfo().offsetMinutes).toBe(420);
  });

  it("combines environment snapshots without GPS coordinates", () => {
    const result = getEnvironmentInfo();
    expect(result).toHaveProperty("device");
    expect(result).toHaveProperty("screen");
    expect(result).toHaveProperty("timezone");
    expect(result).not.toHaveProperty("latitude");
  });
});
