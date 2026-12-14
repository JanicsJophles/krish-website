export const globeCities = [
  { id: 'san-antonio', name: 'San Antonio', latitude: 29.4241, longitude: -98.4936, count: 2, planned: false },
  { id: 'austin', name: 'Austin', latitude: 30.2672, longitude: -97.7431, count: 1, planned: false },
  { id: 'san-francisco', name: 'San Francisco', latitude: 37.7749, longitude: -122.4194, count: 0, planned: true },
  { id: 'new-york', name: 'NYC', latitude: 40.7128, longitude: -74.006, count: 0, planned: true },
  { id: 'seattle', name: 'Seattle', latitude: 47.6062, longitude: -122.3321, count: 0, planned: true },
  { id: 'bombay', name: 'Bombay', latitude: 19.076, longitude: 72.8777, count: 0, planned: true },
  { id: 'new-delhi', name: 'New Delhi', latitude: 28.6139, longitude: 77.209, count: 0, planned: true },
  { id: 'zurich', name: 'Zurich', latitude: 47.3769, longitude: 8.5417, count: 0, planned: true },
  { id: 'valencia', name: 'Valencia', latitude: 39.4699, longitude: -.3763, count: 0, planned: true },
] as const;
export type GlobeCity = typeof globeCities[number]['id'];
const RAD = Math.PI / 180;

export function projectLocation(latitude: number, longitude: number, centerLatitude: number, centerLongitude: number) {
  const lat = latitude * RAD, delta = (longitude - centerLongitude) * RAD, tilt = centerLatitude * RAD;
  return {
    x: Math.cos(lat) * Math.sin(delta),
    y: Math.sin(lat) * Math.cos(tilt) - Math.cos(lat) * Math.cos(delta) * Math.sin(tilt),
    depth: Math.sin(lat) * Math.sin(tilt) + Math.cos(lat) * Math.cos(delta) * Math.cos(tilt),
  };
}

export function surfaceLocation(x: number, y: number, centerLatitude: number, centerLongitude: number) {
  const z = Math.sqrt(Math.max(0, 1 - x*x - y*y));
  const tilt = centerLatitude * RAD;
  return {
    latitude: Math.asin(Math.max(-1, Math.min(1, y*Math.cos(tilt)+z*Math.sin(tilt)))) / RAD,
    longitude: ((centerLongitude + Math.atan2(x,z*Math.cos(tilt)-y*Math.sin(tilt))/RAD + 540) % 360) - 180,
    depth: z,
  };
}

/** Shortest great-circle path, elevated slightly to read as a globe-spanning link. */
export function connectionPoints(from: typeof globeCities[number], to: typeof globeCities[number]) {
  const vector = (city: typeof globeCities[number]) => {
    const lat = city.latitude * RAD, lon = city.longitude * RAD;
    return [Math.cos(lat)*Math.sin(lon), Math.sin(lat), Math.cos(lat)*Math.cos(lon)];
  };
  const a=vector(from),b=vector(to);
  const angle=Math.acos(Math.max(-1,Math.min(1,a.reduce((sum,v,i)=>sum+v*b[i],0))));
  return Array.from({length:65},(_,i)=>{
    const t=i/64,denominator=Math.sin(angle);
    const wa=angle<.0001?1-t:Math.sin((1-t)*angle)/denominator;
    const wb=angle<.0001?t:Math.sin(t*angle)/denominator;
    const v=a.map((n,j)=>wa*n+wb*b[j]);
    return {latitude:Math.asin(Math.max(-1,Math.min(1,v[1])))/RAD,longitude:Math.atan2(v[0],v[2])/RAD,lift:1+Math.sin(t*Math.PI)*.06};
  });
}
