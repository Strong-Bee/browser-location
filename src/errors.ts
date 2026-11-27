import type { LocationErrorCode } from "./types";

export class LocationError extends Error {
  readonly code: LocationErrorCode;

  constructor(code: LocationErrorCode, message: string) {
    super(message);
    this.name = "LocationError";
    this.code = code;
  }
}

export function fromGeolocationError(error: GeolocationPositionError): LocationError {
  switch (error.code) {
    case 1:
      return new LocationError("PERMISSION_DENIED", "Location permission was denied.");
    case 2:
      return new LocationError("POSITION_UNAVAILABLE", "The current position is unavailable.");
    case 3:
      return new LocationError("TIMEOUT", "The location request timed out.");
    default:
      return new LocationError("UNKNOWN", error.message || "Unknown geolocation error.");
  }
}
