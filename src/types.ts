export interface LocationResult {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude: number | null;
  altitudeAccuracy: number | null;
  heading: number | null;
  speed: number | null;
  timestamp: number;
}

export interface LocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

export type PermissionStateValue = PermissionState | "unsupported";

export type LocationErrorCode =
  | "PERMISSION_DENIED"
  | "POSITION_UNAVAILABLE"
  | "TIMEOUT"
  | "UNSUPPORTED"
  | "UNKNOWN";

export interface DeviceInfo {
  userAgent: string | null;
  language: string | null;
  languages: string[];
  platform: string | null;
  vendor: string | null;
  cookieEnabled: boolean | null;
  online: boolean | null;
  hardwareConcurrency: number | null;
  deviceMemory: number | null;
  maxTouchPoints: number | null;
}

export interface ScreenInfo {
  width: number | null;
  height: number | null;
  availableWidth: number | null;
  availableHeight: number | null;
  colorDepth: number | null;
  pixelRatio: number | null;
  orientation: string | null;
}

export interface TimezoneInfo {
  timeZone: string | null;
  locale: string | null;
  offsetMinutes: number | null;
}

export interface NetworkInfo {
  online: boolean | null;
  effectiveType: string | null;
  downlinkMbps: number | null;
  rttMs: number | null;
  saveData: boolean | null;
}

export interface BrowserCapabilities {
  geolocation: boolean;
  permissions: boolean;
  screen: boolean;
  networkInformation: boolean;
  clipboard: boolean;
  mediaDevices: boolean;
  serviceWorker: boolean;
  secureContext: boolean | null;
}

export interface EnvironmentInfo {
  device: DeviceInfo;
  screen: ScreenInfo;
  timezone: TimezoneInfo;
  network: NetworkInfo;
  capabilities: BrowserCapabilities;
}

export interface GeoJSONFeature {
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number];
  };
  properties: Record<string, unknown>;
}
