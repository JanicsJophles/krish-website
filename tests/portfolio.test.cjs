const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

function load(source, env = {}, fetch = async () => { throw new Error('Unexpected fetch'); }) {
  const code = ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', source), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const exports = {};
  const mockRequire = name => {
    if (name !== 'next/server') throw new Error(`Unexpected dependency: ${name}`);
    return { NextResponse: { json: (body, options = {}) => ({ body, status: options.status || 200 }) } };
  };
  new Function('exports', 'require', 'process', 'fetch', 'AbortSignal', code)(exports, mockRequire, { env }, fetch, AbortSignal);
  return exports;
}
const api = 'src/app/api/lastfm/route.ts';

test('missing credentials produce a safe unavailable response', async () => {
  const result = await load(api).GET();
  assert.equal(result.status, 503);
  assert(!JSON.stringify(result).includes('api_key'));
});

test('an empty listening history is a valid empty state', async () => {
  const result = await load(api, { LASTFM_API_KEY: 'test-key' }, async () => ({ ok: true, json: async () => ({ recenttracks: { track: [] } }) })).GET();
  assert.equal(result.status, 200);
  assert.equal(result.body.track, null);
  assert.equal(result.body.isPlaying, false);
});

test('currently playing tracks are normalized and unsafe links are removed', async () => {
  const result = await load(api, { LASTFM_API_KEY: 'test-key' }, async url => {
    assert.equal(url.origin, 'https://ws.audioscrobbler.com');
    return { ok: true, json: async () => ({ recenttracks: { track: [{ name: 'Song', artist: { '#text': 'Artist' }, '@attr': { nowplaying: 'true' }, url: 'javascript:alert(1)', image: [{ size: 'large', '#text': 'https://untrusted.example/image.png' }] }] } }) };
  }).GET();
  assert.equal(result.body.isPlaying, true);
  assert.equal(result.body.track.artist, 'Artist');
  assert.equal(result.body.track.image, '');
  assert.equal(result.body.track.url, 'https://www.last.fm/user/krishanator');
  assert(!JSON.stringify(result).includes('test-key'));
});

test('Last.fm API errors do not become fake listening activity', async () => {
  const result = await load(api, { LASTFM_API_KEY: 'test-key' }, async () => ({ ok: true, json: async () => ({ error: 6, message: 'Upstream failure' }) })).GET();
  assert.equal(result.status, 502);
  assert(!('track' in result.body));
});

test('both cities have finite, positive-sized geometry', () => {
  const { createHomelabScene, labCenters } = load('src/lib/homelab-scene.ts');
  const scene = createHomelabScene();
  for (const voxel of scene) {
    assert(voxel.center.every(Number.isFinite));
    assert(voxel.size.every(value => Number.isFinite(value) && value > 0));
  }
  for (const center of Object.values(labCenters)) assert(scene.some(voxel => Math.abs(voxel.center[0] - center[0]) < 2));
});

test('globe distinguishes existing lab counts from the seven planned cities', () => {
  const { globeCities } = load('src/lib/globe.ts');
  assert.equal(globeCities.filter(city => city.planned).length, 7);
  assert.equal(globeCities.reduce((sum, city) => sum + city.count, 0), 3);
  assert.equal(globeCities.find(city => city.id === 'san-antonio').count, 2);
  assert(globeCities.filter(city => city.planned).every(city => city.count === 0));
});

test('globe projection and inverse agree on visible locations', () => {
  const { projectLocation, surfaceLocation } = load('src/lib/globe.ts');
  for (const [lat, lon] of [[29.4241,-98.4936],[37.7749,-122.4194],[47.6062,-122.3321],[40.7128,-74.006]]) {
    const p=projectLocation(lat,lon,20,-105);
    assert(p.depth>0);
    const inverse=surfaceLocation(p.x,p.y,20,-105);
    assert(Math.abs(inverse.latitude-lat)<.00001);
    assert(Math.abs(inverse.longitude-lon)<.00001);
  }
  assert(projectLocation(0,75,0,-105).depth<0);
});

test('network arcs have finite coordinates and meet the correct city endpoints', () => {
  const { globeCities, connectionPoints }=load('src/lib/globe.ts');
  const hub=globeCities.find(city=>city.id==='austin');
  for(const city of globeCities.filter(city=>city!==hub)) {
    const points=connectionPoints(hub,city);
    assert(points.every(p=>Number.isFinite(p.latitude)&&Number.isFinite(p.longitude)));
    assert(Math.abs(points[0].latitude-hub.latitude)<.00001);
    assert(Math.abs(points.at(-1).longitude-city.longitude)<.00001);
  }
});
