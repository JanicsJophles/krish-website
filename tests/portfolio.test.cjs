const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = path.join(__dirname, '..');

function load(source) {
  const code = ts.transpileModule(fs.readFileSync(path.join(root, source), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const exports = {};
  new Function('exports', 'require', code)(exports, name => { throw new Error(`Unexpected dependency: ${name}`); });
  return exports;
}

test('work lists every professional role, newest first', () => {
  const { work } = load('src/lib/portfolio-content.ts');
  assert.deepEqual(work.map(item => item.company), ['Quacito', 'RackMind', 'Saronic Technologies', 'Repackify', 'AltHQ']);
  for (const item of work) {
    assert(item.role && item.date && item.summary, `${item.company} is missing a field`);
    assert(item.summary.replace(/U\.S\./g, 'US').split(/(?<=\.)\s/).length <= 2, `${item.company} summary is longer than two sentences`);
  }
});

test('projects are the curated set with safe public links', () => {
  const { projects } = load('src/lib/portfolio-content.ts');
  assert.deepEqual(projects.map(item => item.name), ['Atlas', 'Undervid', 'FADE', 'SwiftPlay']);
  assert.equal(projects.find(item => item.name === 'Atlas').url, 'https://atlas.rackmind.ai');
  assert.equal(projects.find(item => item.name === 'Undervid').url, 'https://undervid.rackmind.ai');
  for (const item of projects) if (item.linkLabel) assert.match(item.url, /^https:\/\//);
});

test('copy avoids em dashes and the removed sections', () => {
  const files = ['src/lib/portfolio-content.ts', 'src/app/page.tsx', 'src/app/layout.tsx', 'src/components/SocialHeader.tsx', 'src/components/AsciiGlobe.tsx'];
  for (const file of files) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    assert(!text.includes('—'), `${file} contains an em dash`);
    assert(!/homelab|last\.fm|NowPlaying|Strava/i.test(text), `${file} still references a removed section`);
  }
});

test('retired pages are gone', () => {
  for (const route of ['experiences', 'projects', 'contact', 'wordle', 'youtube-mp3', 'api']) {
    assert(!fs.existsSync(path.join(root, 'src/app', route)), `src/app/${route} should be removed`);
  }
});

test('globe projection and inverse agree on visible locations', () => {
  const { projectLocation, surfaceLocation } = load('src/lib/globe.ts');
  for (const [lat, lon] of [[29.4241, -98.4936], [37.7749, -122.4194], [47.6062, -122.3321], [40.7128, -74.006]]) {
    const p = projectLocation(lat, lon, 20, -105);
    assert(p.depth > 0);
    const inverse = surfaceLocation(p.x, p.y, 20, -105);
    assert(Math.abs(inverse.latitude - lat) < 0.00001);
    assert(Math.abs(inverse.longitude - lon) < 0.00001);
  }
  assert(projectLocation(0, 75, 0, -105).depth < 0);
});
