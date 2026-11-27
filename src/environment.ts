import type {
  BrowserCapabilities, DeviceInfo, EnvironmentInfo, NetworkInfo, ScreenInfo, TimezoneInfo
} from "./types";

type ExtendedNavigator = Navigator & {
  deviceMemory?: number;
  connection?: {
    effectiveType?: string;
    downlink?: number;
    rtt?: number;
    saveData?: boolean;
  };
};

const nullable = (value: unknown): number | null =>
  typeof value === "number" && Number.isFinite(value) ? value : null;

export function getDeviceInfo(): DeviceInfo {
  if (typeof navigator === "undefined") {
    return {
      userAgent: null, language: null, languages: [], platform: null, vendor: null,
      cookieEnabled: null, online: null, hardwareConcurrency: null,
      deviceMemory: null, maxTouchPoints: null
    };
  }
  const n = navigator as ExtendedNavigator;
  return {
    userAgent: n.userAgent || null,
    language: n.language || null,
    languages: Array.from(n.languages || []),
    platform: n.platform || null,
    vendor: n.vendor || null,
    cookieEnabled: typeof n.cookieEnabled === "boolean" ? n.cookieEnabled : null,
    online: typeof n.onLine === "boolean" ? n.onLine : null,
    hardwareConcurrency: nullable(n.hardwareConcurrency),
    deviceMemory: nullable(n.deviceMemory),
    maxTouchPoints: nullable(n.maxTouchPoints)
  };
}

export function getScreenInfo(): ScreenInfo {
  if (typeof screen === "undefined") {
    return {
      width: null, height: null, availableWidth: null, availableHeight: null,
      colorDepth: null, pixelRatio: null, orientation: null
    };
  }
  return {
    width: nullable(screen.width),
    height: nullable(screen.height),
    availableWidth: nullable(screen.availWidth),
    availableHeight: nullable(screen.availHeight),
    colorDepth: nullable(screen.colorDepth),
    pixelRatio: typeof window !== "undefined" ? nullable(window.devicePixelRatio) : null,
    orientation: screen.orientation?.type ?? null
  };
}

export function getTimezoneInfo(): TimezoneInfo {
  if (typeof Intl === "undefined") {
    return { timeZone: null, locale: null, offsetMinutes: null };
  }
  let timeZone: string | null = null;
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch { /* unavailable */ }
  return {
    timeZone,
    locale: typeof navigator !== "undefined" ? navigator.language || null : null,
    offsetMinutes: -new Date().getTimezoneOffset()
  };
}

export function getNetworkInfo(): NetworkInfo {
  if (typeof navigator === "undefined") {
    return { online: null, effectiveType: null, downlinkMbps: null, rttMs: null, saveData: null };
  }
  const n = navigator as ExtendedNavigator;
  const c = n.connection;
  return {
    online: typeof n.onLine === "boolean" ? n.onLine : null,
    effectiveType: c?.effectiveType ?? null,
    downlinkMbps: nullable(c?.downlink),
    rttMs: nullable(c?.rtt),
    saveData: typeof c?.saveData === "boolean" ? c.saveData : null
  };
}

export function getBrowserCapabilities(): BrowserCapabilities {
  const n = typeof navigator !== "undefined" ? navigator : undefined;
  return {
    geolocation: Boolean(n?.geolocation),
    permissions: Boolean(n?.permissions?.query),
    screen: typeof screen !== "undefined",
    networkInformation: Boolean((n as ExtendedNavigator | undefined)?.connection),
    clipboard: Boolean(n?.clipboard),
    mediaDevices: Boolean(n?.mediaDevices),
    serviceWorker: Boolean(n?.serviceWorker),
    secureContext: typeof isSecureContext === "boolean" ? isSecureContext : null
  };
}

/** Returns environment metadata only; does not request or include GPS coordinates. */
export function getEnvironmentInfo(): EnvironmentInfo {
  return {
    device: getDeviceInfo(),
    screen: getScreenInfo(),
    timezone: getTimezoneInfo(),
    network: getNetworkInfo(),
    capabilities: getBrowserCapabilities()
  };
}
