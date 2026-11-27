import type { GeoJSONFeature, LocationResult } from "./types";

export interface Coordinates {
  latitude: number;
  longitude: number;
}

const EARTH_RADIUS_METERS = 6_371_000;

function validate(point: Coordinates): void {
  if (!Number.isFinite(point.latitude) || point.latitude < -90 || point.latitude > 90) {
    throw new RangeError("Latitude must be a finite number between -90 and 90.");
  }
  if (!Number.isFinite(point.longitude) || point.longitude < -180 || point.longitude > 180) {
    throw new RangeError("Longitude must be a finite number between -180 and 180.");
  }
}

/** Returns great-circle distance in meters using the Haversine formula. */
export function distanceBetween(a: Coordinates, b: Coordinates): number {
  validate(a);
  validate(b);
  const rad = (degrees: number) => degrees * Math.PI / 180;
  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);
  const lat1 = rad(a.latitude);
  const lat2 = rad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function toGoogleMapsUrl(point: Coordinates): string {
  validate(point);
  return `https://www.google.com/maps/search/?api=1&query=${point.latitude},${point.longitude}`;
}

export function toOpenStreetMapUrl(point: Coordinates): string {
  validate(point);
  return `https://www.openstreetmap.org/?mlat=${point.latitude}&mlon=${point.longitude}#map=16/${point.latitude}/${point.longitude}`;
}

export function locationToJSON(location: LocationResult, pretty = false): string {
  return JSON.stringify(location, null, pretty ? 2 : 0);
}

export function locationToGeoJSON(
  location: LocationResult,
  properties: Record<string, unknown> = {}
): GeoJSONFeature {
  validate(location);
  return {
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [location.longitude, location.latitude]
    },
    properties: { ...properties, accuracy: location.accuracy, timestamp: location.timestamp }
  };
}
