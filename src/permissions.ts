import type { PermissionStateValue } from "./types";

/** Reads permission state only; it does not prompt for location. */
export async function getPermissionState(): Promise<PermissionStateValue> {
  if (typeof navigator === "undefined" || !navigator.permissions?.query) {
    return "unsupported";
  }
  try {
    const result = await navigator.permissions.query({
      name: "geolocation" as PermissionName
    });
    return result.state;
  } catch {
    return "unsupported";
  }
}
