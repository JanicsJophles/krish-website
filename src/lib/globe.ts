const RAD = Math.PI / 180;

/** Orthographic projection of a latitude/longitude onto a globe centered at the given view. */
export function projectLocation(latitude: number, longitude: number, centerLatitude: number, centerLongitude: number) {
  const lat = latitude * RAD, delta = (longitude - centerLongitude) * RAD, tilt = centerLatitude * RAD;
  return {
    x: Math.cos(lat) * Math.sin(delta),
    y: Math.sin(lat) * Math.cos(tilt) - Math.cos(lat) * Math.cos(delta) * Math.sin(tilt),
    depth: Math.sin(lat) * Math.sin(tilt) + Math.cos(lat) * Math.cos(delta) * Math.cos(tilt),
  };
}

/** Inverse of projectLocation: which latitude/longitude sits under a point on the visible disc. */
export function surfaceLocation(x: number, y: number, centerLatitude: number, centerLongitude: number) {
  const z = Math.sqrt(Math.max(0, 1 - x*x - y*y));
  const tilt = centerLatitude * RAD;
  return {
    latitude: Math.asin(Math.max(-1, Math.min(1, y*Math.cos(tilt)+z*Math.sin(tilt)))) / RAD,
    longitude: ((centerLongitude + Math.atan2(x,z*Math.cos(tilt)-y*Math.sin(tilt))/RAD + 540) % 360) - 180,
    depth: z,
  };
}
