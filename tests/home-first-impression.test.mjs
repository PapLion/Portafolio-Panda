import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('the site opens straight to the content, with no intro loader', () => {
  const app = read('../src/App.vue');
  assert.doesNotMatch(app, /isLoading|loadingProgress|intro-seen/);
  assert.doesNotMatch(read('../src/composables/useLanguage.js'), /loading\.message/);
});

test('About opens with the years building for clients, not with age or the internship', () => {
  const lang = read('../src/composables/useLanguage.js');
  assert.doesNotMatch(lang, /19 años|19-year-old/);
  assert.doesNotMatch(lang, /en prácticas|practice developer/);
  assert.match(lang, /cinco años programando/);
  assert.match(lang, /five years/);
});

test('Neo is not the first home case study', () => {
  const projects = read('../src/components/Projects.vue');
  const list = projects.slice(projects.indexOf('const homeCaseStudies = ['));
  const titles = [...list.matchAll(/^    title: '([^']+)'/gm)].map((m) => m[1]);
  assert.ok(titles.length > 1);
  assert.doesNotMatch(titles[0], /Neo/);
  assert.match(titles.at(-1), /Neo Project/);
});

test('the Roblox client quote is on the /game-dev card, not only inside its details', () => {
  const roblox = read('../src/pages/RobloxGameDev.vue');
  const card = roblox.slice(roblox.indexOf('<ProjectCard'), roblox.indexOf('<ProjectModal'));
  assert.match(card, /:quote="flagship\.quote"/);
  assert.match(card, /:quote-author="flagship\.quoteAuthor"/);
  const projectCard = read('../src/components/ProjectCard.vue');
  assert.match(projectCard, /<blockquote v-if="quote"/);
});
