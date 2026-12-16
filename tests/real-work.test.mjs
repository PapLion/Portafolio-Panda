import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const appPath = new URL('../src/App.vue', import.meta.url);
const componentPath = new URL('../src/components/RealWork.vue', import.meta.url);
const robloxPagePath = new URL('../src/pages/RobloxGameDev.vue', import.meta.url);
const vercelPath = new URL('../vercel.json', import.meta.url);

test('portfolio keeps the existing Projects and RealWork sections on the home route', () => {
  const app = readFileSync(appPath, 'utf8');
  assert.match(app, /<Projects\s*\/>/);
  assert.ok(existsSync(componentPath), 'RealWork.vue should exist');
  assert.match(app, /import RealWork from '\.\/components\/RealWork\.vue'/);
  assert.match(app, /<RealWork\s*\/>/);
});

test('home real-work section keeps BloxTop but moves Roblox details to the Roblox section of /game-dev', () => {
  const source = readFileSync(componentPath, 'utf8');
  assert.match(source, /BloxTop/);
  assert.match(source, /href="\/game-dev#roblox"/);
  assert.doesNotMatch(source, /Roblox Gameplay & NPC Systems/);
  assert.doesNotMatch(source, /Sistemas de Gameplay y NPCs en Roblox/);
});

test('app sends the old /roblox-gamedev route to /game-dev#roblox', () => {
  const app = readFileSync(appPath, 'utf8');
  assert.match(app, /isLegacyRobloxRoute/);
  assert.match(app, /\/roblox-gamedev/);
  assert.match(app, /\/game-dev#roblox/);
  assert.doesNotMatch(app, /<RobloxGameDev\b/);
  assert.ok(existsSync(robloxPagePath), 'RobloxGameDev.vue should exist');
});

test('dedicated Roblox/Game Dev page presents systems as experience areas without GitHub links', () => {
  assert.ok(existsSync(robloxPagePath), 'RobloxGameDev.vue should exist');
  const source = readFileSync(robloxPagePath, 'utf8');

  assert.match(source, /First-Person Shooter Combat/);
  assert.match(source, /Advanced NPC & AI Systems/);
  assert.match(source, /Cars & Aircraft/);
  assert.match(source, /Quick-Time Events/);
  assert.match(source, /Narrative & Dialogue Systems/);
  assert.match(source, /Simulator Systems/);
  assert.match(source, /Fighting Game Combat/);
  // Framed as game dev case studies in general, shown with the home page's Case Studies carousel.
  assert.match(source, /Game Development Case Studies/);
  assert.match(source, /Casos de estudio de game dev/);
  assert.match(source, /import Projects from '\.\.\/components\/Projects\.vue'/);
  assert.match(source, /<Projects[\s\S]*:items="carouselStudies"[\s\S]*:title="copy\.caseStudiesTitle"/);
  assert.match(source, /stack: study\.tags/);
  const carousel = readFileSync(new URL('../src/components/Projects.vue', import.meta.url), 'utf8');
  assert.match(carousel, /props\.items \?\? homeCaseStudies/);
  assert.doesNotMatch(source, /github\.com/i);
  assert.doesNotMatch(source, /Roblox-Scripting-Work/);
});

test('Vercel rewrites direct /roblox-gamedev visits to the SPA entry point', () => {
  const config = JSON.parse(readFileSync(vercelPath, 'utf8'));
  assert.ok(
    config.rewrites?.some(
      (rewrite) => rewrite.source === '/roblox-gamedev' && rewrite.destination === '/index.html',
    ),
    'vercel.json should rewrite /roblox-gamedev to /index.html',
  );
});


test('home positions BloxTop as concise flagship work and keeps Roblox subtle', () => {
  const source = readFileSync(componentPath, 'utf8');
  const navbar = readFileSync(new URL('../src/components/Navbar.vue', import.meta.url), 'utf8');

  assert.match(source, /Flagship Project/);
  assert.match(source, /Proyecto insignia/);
  assert.match(source, /Production client project/);
  assert.doesNotMatch(source, /Playwright/);
  assert.doesNotMatch(source, /Work shipped outside the portfolio/);
  assert.doesNotMatch(source, /Trabajo publicado fuera del portafolio/);
  assert.doesNotMatch(source, /actively maintain/i);
  assert.doesNotMatch(source, /Ongoing engineering and maintenance/i);

  assert.doesNotMatch(navbar, /href:\s*['"]\/roblox-gamedev['"]/);
  assert.match(navbar, /href:\s*['"]\/game-dev['"]/);

  assert.match(source, /Looking for Roblox \/ Game Dev\?/);
  assert.match(source, /¿Buscas Roblox \/ Game Dev\?/);
  assert.doesNotMatch(source, /robloxRouteDescription/);
});


test('flagship project appears before My Knowledge on the home page', () => {
  const app = readFileSync(appPath, 'utf8');
  const flagshipIndex = app.indexOf('<RealWork />');
  const knowledgeIndex = app.indexOf('<Skills />');

  assert.ok(flagshipIndex !== -1, 'RealWork should render on home');
  assert.ok(knowledgeIndex !== -1, 'Skills should render on home');
  assert.ok(flagshipIndex < knowledgeIndex, 'Flagship Project should appear before My Knowledge');
});


test('game dev case studies are browsed with the home carousel instead of the old selector', () => {
  const source = readFileSync(robloxPagePath, 'utf8');
  const carousel = readFileSync(new URL('../src/components/Projects.vue', import.meta.url), 'utf8');

  // The old card, modal and side-scrolling selector are gone from the case studies.
  assert.doesNotMatch(source, /selectStudy\(index\)/);
  assert.doesNotMatch(source, /openPanel = 'case-study'/);
  // Dots, previous/next and the counter come from the shared carousel.
  assert.match(carousel, /class="case-indicators"/);
  assert.match(carousel, /@click="prev"/);
  assert.match(carousel, /@click="next"/);
  assert.match(carousel, /aria-live="polite"/);
});


test('Roblox/Game Dev flagship reads like portfolio work instead of a generated landing card', () => {
  const source = readFileSync(robloxPagePath, 'utf8');
  const assetPaths = [
    '/images/roblox/flagship/npc-production-map.webp',
    '/images/roblox/flagship/surrender-arrest.webp',
    '/images/roblox/flagship/fps-combat.webp',
    '/images/roblox/flagship/weapon-optics-hud.webp',
    '/images/roblox/flagship/ragdoll-weapon-drop.webp',
    '/images/roblox/flagship/studio-workflow.webp',
  ];

  assert.match(source, /flagship-editorial/);
  assert.match(source, /flagship-contact-sheet/);
  assert.match(source, /flagship\.scope/);
  assert.match(source, /flagshipEvidence/);
  assert.match(source, /flagshipPrimaryEvidence/);
  assert.match(source, /flagshipSecondaryEvidence/);
  assert.match(source, /openEvidence\(/);
  assert.match(source, /previousEvidence/);
  assert.match(source, /nextEvidence/);
  assert.match(source, /exceeded my expectations/i);

  assert.doesNotMatch(source, /manga-panel border-2 border-white/);
  assert.doesNotMatch(source, /flagship-filmstrip/);
  assert.doesNotMatch(source, /flagshipAreas/);
  assert.doesNotMatch(source, /scopeLabel/);
  assert.doesNotMatch(source, /Development evidence/);
  assert.doesNotMatch(source, /What I built/);
  assert.doesNotMatch(source, /v-for="tag in flagship\.tags"/);
  assert.doesNotMatch(source, /v-for="tech in copy\.stack"/);

  for (const assetPath of assetPaths) {
    assert.match(source, new RegExp(assetPath.replaceAll('/', '\\/')));
  }

  assert.doesNotMatch(source, /pdadraJb20o/i);
  assert.doesNotMatch(source, /1,?000\s+Robux/i);
});


test('home features Pucket with an accurate real/simulated split and an optimized screenshot gallery', async () => {
  const { existsSync } = await import('node:fs');
  const source = readFileSync(componentPath, 'utf8');
  const gallery = readFileSync(new URL('../src/components/ProjectGallery.vue', import.meta.url), 'utf8');

  assert.match(source, /title: 'Pucket'/);
  assert.match(source, /\(testnets\)/);
  assert.match(source, /badge: "Client project"/);
  assert.match(source, /badge: "Proyecto para cliente"/);
  assert.match(source, /contributed to backend work/);
  assert.match(source, /parte del backend/);
  assert.match(source, /Exchange engine:/);
  assert.match(source, /Motor de exchange:/);
  assert.match(source, /<ProjectGallery/);
  assert.match(gallery, /loading="lazy"/);
  assert.match(gallery, /role="dialog"/);

  const ids = [...source.matchAll(/\{ id: '(\d\d-[a-z0-9-]+)', caption/g)].map((m) => m[1]);
  assert.ok(ids.length >= 10, 'Pucket gallery should list its screenshots');
  for (const id of new Set(ids)) {
    for (const width of [360, 900]) {
      assert.ok(
        existsSync(new URL(`../public/images/pucket/${id}-${width}.webp`, import.meta.url)),
        `missing ${id}-${width}.webp`,
      );
    }
  }
});


test('BloxTop shows real screenshots through the shared gallery, with optimized assets', async () => {
  const { existsSync } = await import('node:fs');
  const source = readFileSync(componentPath, 'utf8');

  assert.match(source, /galleryPath: '\/images\/bloxtop'/);
  assert.match(source, /featuredShot: true/);
  assert.match(source, /galleryPath: '\/images\/pucket'/);

  const block = source.slice(source.indexOf('const bloxtopShots'), source.indexOf('const projects'));
  const shots = [...block.matchAll(/\{ id: '([a-z0-9-]+)', caption: '[^']+', \.\.\.(wide|tall) \}/g)];
  assert.ok(shots.length >= 10, 'BloxTop should list its screenshots in both languages');
  const sizes = { wide: [480, 1200], tall: [240, 390] };
  for (const [, id, shape] of shots) {
    for (const width of sizes[shape]) {
      assert.ok(
        existsSync(new URL(`../public/images/bloxtop/${id}-${width}.webp`, import.meta.url)),
        `missing ${id}-${width}.webp`,
      );
    }
  }
});


test('BloxAds is listed as client work with its public screenshots in both sizes', async () => {
  const { existsSync } = await import('node:fs');
  const source = readFileSync(componentPath, 'utf8');

  assert.match(source, /title: 'BloxAds'/);
  assert.match(source, /galleryPath: '\/images\/bloxads'/);
  assert.match(source, /href: 'https:\/\/bloxads\.gg'/);

  const block = source.slice(source.indexOf('const bloxadsShots'), source.indexOf('const bloxtopShots'));
  const shots = [...block.matchAll(/\{ id: '([a-z0-9-]+)', caption: '[^']+', \.\.\.wide \}/g)];
  assert.equal(shots.length, 6, 'BloxAds should list three screenshots in each language');
  for (const [, id] of shots) {
    for (const width of [480, 1200]) {
      assert.ok(
        existsSync(new URL(`../public/images/bloxads/${id}-${width}.webp`, import.meta.url)),
        `missing ${id}-${width}.webp`,
      );
    }
  }
});

test('home features Chimero with factual copy and every gallery image in both sizes', async () => {
  const { existsSync } = await import('node:fs');
  const source = readFileSync(componentPath, 'utf8');
  const caseStudies = readFileSync(new URL('../src/components/Projects.vue', import.meta.url), 'utf8');

  assert.match(source, /title: 'Chimero'/);
  assert.match(source, /Chamero client/);
  assert.match(source, /cliente Chamero/);
  assert.match(source, /six months/);
  assert.match(source, /seis meses/);
  assert.match(source, /galleryPath: '\/images\/chimero'/);
  assert.match(source, /https:\/\/github\.com\/PapLion\/Chimero/);
  assert.match(source, /fictional profile/);
  assert.match(source, /perfil ficticio/);
  assert.doesNotMatch(caseStudies, /dnd-kit/);

  const block = source.slice(source.indexOf('chimero: {'), source.indexOf('pucket: {', source.indexOf('chimero: {')));
  const ids = [...block.matchAll(/\{ id: '([a-z-]+)', caption: "[^"]+", \.\.\.chimeroShot \}/g)].map((m) => m[1]);
  assert.ok(ids.length >= 10, 'Chimero gallery should list its screenshots');
  for (const id of ids) {
    for (const width of [480, 1200]) {
      assert.ok(existsSync(new URL(`../public/images/chimero/${id}-${width}.webp`, import.meta.url)), `missing ${id}-${width}.webp`);
    }
  }
});


test('Chimero and Pucket appear only in flagship client work, not in Case Studies', () => {
  const studies = readFileSync(new URL('../src/components/Projects.vue', import.meta.url), 'utf8');
  const featured = readFileSync(componentPath, 'utf8');
  assert.doesNotMatch(studies, /Chimero|Pucket/);
  assert.match(featured, /title: 'Chimero'/);
  assert.match(featured, /title: 'Pucket'/);
  assert.match(featured, /Chamero client/);
  assert.match(featured, /recurring paid work/);
  assert.match(featured, /contributed to backend work/);
  assert.match(featured, /Proyecto para cliente/);
});
