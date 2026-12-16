import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

import { gameDevEngineSections, gameDevMeta, gameDevProjects, gameDevTiers } from '../src/data/gameDevProjects.js';

const app = readFileSync(new URL('../src/App.vue', import.meta.url), 'utf8');
const navbar = readFileSync(new URL('../src/components/Navbar.vue', import.meta.url), 'utf8');
const page = readFileSync(new URL('../src/pages/GameDev.vue', import.meta.url), 'utf8');
const featured = readFileSync(
  new URL('../src/components/gamedev/FeaturedGameProject.vue', import.meta.url),
  'utf8',
);
const roblox = readFileSync(new URL('../src/pages/RobloxGameDev.vue', import.meta.url), 'utf8');
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

test('/game-dev is its own route, served by Vercel, and linked from navigation', () => {
  assert.match(app, /import GameDev from '\.\/pages\/GameDev\.vue'/);
  assert.match(app, /currentPath === '\/game-dev'/);
  assert.match(app, /<GameDev\b[^>]*\/>/);
  assert.ok(vercel.rewrites.some((r) => r.source === '/game-dev' && r.destination === '/index.html'));
  assert.match(navbar, /href:\s*"\/game-dev"/);
});

test('Roblox lives inside /game-dev as its own engine section, and the old route redirects there', () => {
  assert.ok(gameDevEngineSections.some((s) => s.id === 'roblox'), 'missing dedicated Roblox section');
  assert.match(page, /import RobloxGameDev from '\.\/RobloxGameDev\.vue'/);
  assert.match(page, /<RobloxGameDev v-if="tier\.roblox && tier\.id === 'paid'" part="paid"/);
  // The game dev case studies come right after paid work, in the default view and under #roblox.
  assert.match(page, /<RobloxGameDev v-if="tier\.roblox && tier\.id === 'paid'" part="case-study"/);
  assert.match(page, /window\.location\.hash/);
  assert.match(page, /hashchange/);
  assert.doesNotMatch(page, /href="\/roblox-gamedev"/);
  assert.doesNotMatch(roblox, /<h1\b/);
  assert.doesNotMatch(app, /import RobloxGameDev/);
  assert.match(app, /currentPath === '\/roblox-gamedev'/);
  assert.match(app, /replaceState\(null, '', '\/game-dev#roblox'\)/);
  assert.doesNotMatch(navbar, /\/roblox-gamedev/);
});

test('/game-dev positioning is engine-agnostic and preserves bilingual metadata', () => {
  for (const lang of ['en', 'es']) {
    assert.ok(gameDevMeta[lang].title);
    assert.ok(gameDevMeta[lang].intro);
    assert.doesNotMatch(gameDevMeta[lang].title, /Godot/i);
  }
  assert.match(page, /FeaturedGameProject/);
  assert.match(page, /href="#roblox"/);
});

test('all featured game dev projects have valid bilingual copy, repos, and local media files', () => {
  assert.ok(gameDevProjects.length >= 2);
  assert.ok(gameDevEngineSections.some((s) => s.id === 'unity'), 'missing dedicated Unity section');
  assert.ok(gameDevEngineSections.some((s) => s.id === 'godot'), 'missing dedicated Godot section');
  assert.ok(gameDevEngineSections.some((s) => s.id === 'unreal'), 'missing dedicated Unreal section');
  assert.ok(gameDevProjects.some((p) => p.engineFamily === 'unity'), 'missing Unity project');
  assert.ok(gameDevProjects.some((p) => p.engineFamily === 'godot'), 'missing Godot project');
  assert.ok(gameDevProjects.some((p) => p.engineFamily === 'unreal'), 'missing Unreal project');
  for (const project of gameDevProjects) {
    assert.ok(project.id && project.engine && project.engineFamily && project.language);
    assert.match(project.repoUrl, /^https:\/\/github\.com\/PapLion\/(Godot|Unity|Unreal|Roblox)-Scripting-Work/);
    for (const lang of ['en', 'es']) {
      assert.ok(project.title[lang] && project.description[lang] && project.scopeNote[lang]);
      assert.ok(project.verification[lang].length >= 1);
    }

    const demoVideo = new URL(`../public${project.mainDemo.src}`, import.meta.url);
    const demoPoster = new URL(`../public${project.mainDemo.poster}`, import.meta.url);
    assert.ok(existsSync(demoVideo), `missing ${project.mainDemo.src}`);
    assert.ok(existsSync(demoPoster), `missing ${project.mainDemo.poster}`);

    for (const clip of project.clips ?? []) {
      const clipVideo = new URL(`../public${clip.src}`, import.meta.url);
      const clipPoster = new URL(`../public${clip.poster}`, import.meta.url);
      assert.ok(existsSync(clipVideo), `missing ${clip.src}`);
      assert.ok(existsSync(clipPoster), `missing ${clip.poster}`);
      assert.ok(clip.title.en && clip.title.es);
    }
  }
});

test('video delivery avoids eager downloading of secondary clips and autoplay with audio', () => {
  assert.match(featured, /preload="metadata"/);
  assert.match(featured, /preload="none"/);
  assert.match(featured, /loading="lazy"/);
  assert.match(featured, /muted/);
  assert.doesNotMatch(featured, /autoplay/i);
  assert.doesNotMatch(featured, /View Source on GitHub|Architecture Docs/);
});

test('/game-dev shows paid work first, then case studies, then a quieter lab', () => {
  assert.deepEqual(gameDevTiers.map((t) => t.id), ['paid', 'case-study', 'lab']);
  for (const tier of gameDevTiers) {
    for (const lang of ['en', 'es']) assert.ok(tier.title[lang] && tier.subtitle[lang]);
  }
  for (const project of gameDevProjects) {
    assert.ok(gameDevTiers.some((t) => t.id === project.tier), `${project.id} has no valid tier`);
  }
  assert.equal(gameDevProjects.find((p) => p.id === 'shadow-step-stealth-prototype').tier, 'paid');
  // The lab shows visible cards too, under a quieter heading; Unity's RPG lives there and Unreal is an own project.
  assert.doesNotMatch(page, /LabProjectList/);
  assert.equal(gameDevProjects.find((p) => p.id === 'action-rpg-combat-framework').tier, 'lab');
  assert.equal(gameDevProjects.find((p) => p.id === 'tactical-stealth-ai').tier, 'case-study');
  assert.match(roblox, /part !== 'case-study'/);
  assert.match(roblox, /part !== 'paid'/);
});

test('projects show as compact cards and open their full details on demand', () => {
  const card = readFileSync(new URL('../src/components/ProjectCard.vue', import.meta.url), 'utf8');
  const modal = readFileSync(new URL('../src/components/ProjectModal.vue', import.meta.url), 'utf8');
  const realWork = readFileSync(new URL('../src/components/RealWork.vue', import.meta.url), 'utf8');

  // The card never embeds a video player; videos live in the details.
  assert.doesNotMatch(card, /<video/);
  assert.match(card, /tags\.slice\(0, 4\)/);
  assert.match(modal, /<Teleport to="body">/);
  assert.match(modal, /aria-modal="true"/);
  assert.match(modal, /keydown\.esc/);

  for (const source of [featured, roblox, realWork]) {
    assert.match(source, /<ProjectCard/);
    assert.match(source, /<ProjectModal/);
  }
  // Paid work and case studies are laid out as a grid of cards.
  assert.match(page, /grid grid-cols-1/);
  assert.match(page, /part="assets"/);
});

test('every page lets the shared space background show through', () => {
  const assets = readFileSync(new URL('../src/pages/AssetCatalog.vue', import.meta.url), 'utf8');
  const neo = readFileSync(new URL('../src/pages/Neo.vue', import.meta.url), 'utf8');
  assert.match(app, /<SpaceBackground \/>/);
  for (const source of [page, assets, neo]) {
    // The page's outer wrapper is the line right after <template>.
    assert.doesNotMatch(source.split('\n')[1], /bg-black/);
  }
});
