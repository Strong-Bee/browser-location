
import type { LocationResult } from "./types";

export function getGoogleMapsUrl(location: Pick<
  LocationResult,
  "latitude" | "longitude"
>): string {
  return `https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`;
}

export function getGoogleMapsDirectionsUrl(
  location: Pick<LocationResult, "latitude" | "longitude">
): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`;
}

export function getOpenStreetMapUrl(
  location: Pick<LocationResult, "latitude" | "longitude">
): string {
  return `https://www.openstreetmap.org/?mlat=${location.latitude}&mlon=${location.longitude}#map=17/${location.latitude}/${location.longitude}`;
}
