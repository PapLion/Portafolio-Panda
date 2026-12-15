import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { categories, IMAGE_WIDTHS, models, homeHighlights, robloxHighlights, formatCount } from '../src/data/models3d.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('app renders the asset catalog for /assets and the old /3d-modeling and /ui routes', () => {
  const app = read('../src/App.vue');
  assert.match(app, /import AssetCatalog from '\.\/pages\/AssetCatalog\.vue'/);
  assert.match(app, /isAssetsRoute = \['\/assets', '\/3d-modeling', '\/ui'\]\.includes\(currentPath\)/);
  assert.match(app, /<AssetCatalog v-else-if="isAssetsRoute"\s*\/>/);
  const catalog = read('../src/pages/AssetCatalog.vue');
  assert.match(catalog, /<Modeling3D\s*\/>/);
  // UI experiments sit folded at the end, after the models
  assert.match(catalog, /<UiLibrary v-if="showUi"\s*\/>/);
  assert.ok(catalog.indexOf('<Modeling3D') < catalog.indexOf('<UiLibrary'));
  assert.doesNotMatch(catalog, /href="#ui"/);
  // existing routes and sections stay
  assert.match(app, /<GameDev v-if="isGameDevRoute"\s*\/>/);
  // The home page is about programming work: the 3D models live only in /assets.
  assert.match(app, /<RealWork\s*\/>\s*<Skills\s*\/>/);
  assert.doesNotMatch(app, /ModelingTeaser/);
});

test('Vercel rewrites direct /assets and /3d-modeling visits to the SPA entry point', () => {
  const config = JSON.parse(read('../vercel.json'));
  assert.ok(config.rewrites.some((r) => r.source === '/assets' && r.destination === '/index.html'));
  assert.ok(config.rewrites.some((r) => r.source === '/3d-modeling' && r.destination === '/index.html'));
  assert.ok(config.rewrites.some((r) => r.source === '/roblox-gamedev' && r.destination === '/index.html'));
});

test('navigation and the Roblox page link to the asset catalog', () => {
  const navbar = read('../src/components/Navbar.vue');
  assert.match(navbar, /href:\s*"\/assets"/);
  const lang = read('../src/composables/useLanguage.js');
  assert.equal(lang.match(/"nav\.modeling": "Assets"/g)?.length, 2);
  const roblox = read('../src/pages/RobloxGameDev.vue');
  assert.doesNotMatch(roblox, /<ModelingShowcase/);
  assert.match(roblox, /href="\/assets"/);
});

test('model data is the single source: unique slugs, valid categories and links', () => {
  const slugs = new Set();
  for (const model of models) {
    assert.ok(!slugs.has(model.slug), `duplicate slug ${model.slug}`);
    slugs.add(model.slug);
    assert.ok(categories.some((c) => c.id === model.category), `${model.slug} category`);
    for (const lang of ['en', 'es']) {
      assert.ok(model.name[lang] && model.summary[lang], `${model.slug} copy ${lang}`);
      for (const view of model.views) assert.ok(view.label[lang], `${model.slug}/${view.id} label ${lang}`);
    }
    if (!model.kind) {
      assert.ok(Number.isInteger(model.stats.tris) && model.stats.tris > 0, `${model.slug} tris`);
      assert.ok(model.structure.en && model.structure.es, `${model.slug} structure`);
    }
  }
  for (const model of models) for (const slug of model.includes ?? []) assert.ok(slugs.has(slug), `include ${slug}`);
  for (const slug of [...homeHighlights, ...robloxHighlights]) assert.ok(slugs.has(slug), `highlight ${slug}`);
});

test('every gallery view has its optimized images in public/', () => {
  for (const model of models) {
    for (const view of model.views) {
      for (const width of IMAGE_WIDTHS[view.shape]) {
        const file = new URL(`../public/images/3d/${model.slug}/${view.id}-${width}.webp`, import.meta.url);
        assert.ok(existsSync(file), `missing ${model.slug}/${view.id}-${width}.webp`);
      }
    }
  }
});

test('copy stays factual: no inflated or unverified claims', () => {
  const sources = [
    read('../src/data/models3d.js'),
    read('../src/pages/Modeling3D.vue'),
    read('../src/components/ModelingTeaser.vue'),
  ].join('\n');
  for (const banned of [/principiante/i, /beginner/i, /reci[eé]n empezando/i, /\bAAA\b/, /\bsenior\b/i, /years of experience/i, /años de experiencia/i, /game-ready/i, /Roblox[- ]tested/i, /\bclients?\b.*\bmodel/i]) {
    assert.doesNotMatch(sources, banned);
  }
  // the guard is the only rigged piece and its rig is credited to Roblox's reference files
  const guard = models.find((m) => m.slug === 'guard');
  assert.equal(guard.stats.bones, 51);
  assert.match(guard.notes.en[0], /official reference files/);
  assert.ok(models.filter((m) => m.stats?.bones).length === 1);
  // own work, not a service offer
  assert.doesNotMatch(sources, /Need models|Necesitas modelos|New specialty|Nueva especialidad|services:/);
});

test('counts are formatted with grouping in both languages', () => {
  assert.equal(formatCount(26334, 'es'), '26.334');
  assert.equal(formatCount(7402, 'en'), '7,402');
  assert.equal(formatCount(364, 'es'), '364');
});
