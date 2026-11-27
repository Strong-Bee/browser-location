import { describe, expect, it } from "vitest";
import {
  distanceBetween, toGoogleMapsUrl, toOpenStreetMapUrl, locationToGeoJSON
} from "../src";

describe("geospatial helpers", () => {
  it("returns zero for identical points", () => {
    expect(distanceBetween({ latitude: 0, longitude: 0 }, { latitude: 0, longitude: 0 })).toBe(0);
  });

  it("calculates a plausible distance", () => {
    const distance = distanceBetween(
      { latitude: -0.5071, longitude: 101.4478 },
      { latitude: -0.5, longitude: 101.45 }
    );
    expect(distance).toBeGreaterThan(700);
    expect(distance).toBeLessThan(900);
  });

  it("rejects invalid coordinates", () => {
    expect(() => distanceBetween(
      { latitude: 91, longitude: 0 }, { latitude: 0, longitude: 0 }
    )).toThrow(RangeError);
  });

  it("creates map URLs", () => {
    const p = { latitude: 1, longitude: 2 };
    expect(toGoogleMapsUrl(p)).toContain("1,2");
    expect(toOpenStreetMapUrl(p)).toContain("mlat=1");
  });

  it("uses GeoJSON longitude-latitude order", () => {
    const feature = locationToGeoJSON({
      latitude: 10, longitude: 20, accuracy: 5, altitude: null,
      altitudeAccuracy: null, heading: null, speed: null, timestamp: 123
    });
    expect(feature.geometry.coordinates).toEqual([20, 10]);
  });
});
