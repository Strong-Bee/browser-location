import { LocationError, fromGeolocationError } from "./errors";
import type { LocationOptions, LocationResult } from "./types";

function geolocation(): Geolocation {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    throw new LocationError("UNSUPPORTED", "Geolocation is not supported in this environment.");
  }
  return navigator.geolocation;
}

function normalize(position: GeolocationPosition): LocationResult {
  const c = position.coords;
  return {
    latitude: c.latitude,
    longitude: c.longitude,
    accuracy: c.accuracy,
    altitude: c.altitude,
    altitudeAccuracy: c.altitudeAccuracy,
    heading: c.heading,
    speed: c.speed,
    timestamp: position.timestamp
  };
}

function options(input: LocationOptions = {}): PositionOptions {
  return {
    enableHighAccuracy: input.enableHighAccuracy ?? false,
    timeout: input.timeout ?? 15_000,
    maximumAge: input.maximumAge ?? 0
  };
}

/** Requests a single position. Calling this may trigger the browser permission prompt. */
export function getLocation(input: LocationOptions = {}): Promise<LocationResult> {
  let api: Geolocation;
  try {
    api = geolocation();
  } catch (error) {
    return Promise.reject(error);
  }

  return new Promise((resolve, reject) => {
    api.getCurrentPosition(
      (position) => resolve(normalize(position)),
      (error) => reject(fromGeolocationError(error)),
      options(input)
    );
  });
}

/** Watches position changes. Call the returned function to stop the watch. */
export function watchLocation(
  onLocation: (location: LocationResult) => void,
  onError?: (error: LocationError) => void,
  input: LocationOptions = {}
): () => void {
  const api = geolocation();
  const watchId = api.watchPosition(
    (position) => onLocation(normalize(position)),
    (error) => onError?.(fromGeolocationError(error)),
    options(input)
  );
  let active = true;
  return () => {
    if (!active) return;
    active = false;
    api.clearWatch(watchId);
  };
}
