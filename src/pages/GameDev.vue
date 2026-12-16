<template>
  <section class="min-h-screen pt-24 sm:pt-28 pb-8 sm:pb-10 md:pb-12" aria-labelledby="gamedev-title">
    <div class="container mx-auto px-4 max-w-6xl">
      <!-- Engine-Agnostic Hero -->
      <header class="border-t border-white/20 pt-6 sm:pt-8 mb-10 sm:mb-12">
        <p class="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-white/45">
          {{ meta.eyebrow }}
        </p>

        <h1
          id="gamedev-title"
          class="mt-3 text-3xl sm:text-4xl md:text-[2.75rem] font-bold manga-text leading-[1.08] max-w-4xl"
        >
          {{ meta.title }}
        </h1>

        <p class="mt-4 text-sm sm:text-base text-white/72 leading-relaxed max-w-3xl">
          {{ meta.intro }}
        </p>

        <div class="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 text-xs sm:text-sm">
          <div class="flex flex-wrap items-center gap-2" role="group" :aria-label="copy.engineFilterLabel">
            <button
              type="button"
              @click="selectEngine('all')"
              :class="[
                'px-3 py-1.5 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer',
                selectedEngine === 'all'
                  ? 'bg-white text-black border-white font-bold'
                  : 'border-white/30 text-white/70 hover:border-white hover:text-white',
              ]"
            >
              {{ copy.allEngines }}
            </button>
            <button
              v-for="section in gameDevEngineSections"
              :key="section.id"
              type="button"
              @click="selectEngine(section.id)"
              :class="[
                'px-3 py-1.5 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer',
                selectedEngine === section.id
                  ? 'bg-white text-black border-white font-bold'
                  : 'border-white/30 text-white/70 hover:border-white hover:text-white',
              ]"
            >
              {{ section.label }}
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-2 text-white/55">
            <span>{{ meta.robloxCallout }}</span>
            <a href="#roblox" class="text-white underline underline-offset-4 hover:text-white/80">
              {{ meta.robloxCta }} →
            </a>
          </div>
        </div>
      </header>

      <!-- Work by tier: paid client work, case studies, then the lab. The engine chips filter every tier. -->
      <div id="game-dev-work" class="space-y-14 sm:space-y-16">
        <template v-for="tier in visibleTiers" :key="tier.id">
        <section
          :id="`tier-${tier.id}`"
          :aria-labelledby="`tier-title-${tier.id}`"
          class="space-y-6"
        >
          <div
            v-if="tier.id !== 'lab'"
            class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-4 border-b border-white/25"
          >
            <div>
              <p class="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-white/45">
                {{ tier.eyebrow[lang] }}
              </p>
              <h2
                :id="`tier-title-${tier.id}`"
                class="mt-1 text-2xl sm:text-3xl font-bold manga-text"
              >
                {{ tier.title[lang] }}
              </h2>
              <p class="mt-2 text-xs sm:text-sm text-white/65 max-w-2xl">
                {{ tier.subtitle[lang] }}
              </p>
            </div>
            <span class="text-[11px] uppercase tracking-[0.2em] text-white/45 shrink-0">
              {{ tier.count }} {{ tier.count === 1 ? copy.projectSingular : copy.projectPlural }}
            </span>
          </div>

          <!-- The lab is a normal, quieter section: smaller heading and smaller cards than the work above. -->
          <div
            v-else
            class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-3 border-b border-white/15"
          >
            <div>
              <p class="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-white/40">
                {{ tier.eyebrow[lang] }}
              </p>
              <h2 :id="`tier-title-${tier.id}`" class="mt-1 text-xl sm:text-2xl font-bold manga-text text-white/80">
                {{ tier.title[lang] }}
              </h2>
              <p class="mt-1 text-xs sm:text-sm text-white/50 max-w-2xl">{{ tier.subtitle[lang] }}</p>
            </div>
            <span class="text-[11px] uppercase tracking-[0.2em] text-white/40 shrink-0">
              {{ tier.count }} {{ tier.count === 1 ? copy.projectSingular : copy.projectPlural }}
            </span>
          </div>

          <!-- Each project is a compact card; its full details open on demand. -->
          <div
            :class="[
              'grid grid-cols-1 gap-6',
              tier.id === 'paid'
                ? 'md:grid-cols-2 lg:gap-8'
                : tier.id === 'lab' || tier.count >= 3
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : 'md:grid-cols-2',
            ]"
          >
            <RobloxGameDev v-if="tier.roblox && tier.id === 'paid'" part="paid" />
            <FeaturedGameProject
              v-for="project in tier.projects"
              :key="project.id"
              :project="project"
              :lang="lang"
            />
          </div>

          <RobloxGameDev v-if="tier.roblox && tier.id === 'case-study'" part="assets" />
        </section>

        <!-- Game dev case studies, shown like the home page's Case Studies, right after paid work. -->
        <RobloxGameDev v-if="tier.roblox && tier.id === 'paid'" part="case-study" />
        </template>
      </div>

      <!-- Footer Links -->
      <footer class="mt-12 sm:mt-16 pt-8 border-t border-white/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div class="flex flex-wrap gap-5 text-xs sm:text-sm text-white/65">
          <a href="/assets" class="hover:text-white transition-colors">{{ copy.modeling }} →</a>
        </div>
        <a
          href="/#contact"
          class="inline-flex items-center justify-center border border-white px-4 py-2 text-xs sm:text-sm font-medium hover:bg-white hover:text-black transition-colors w-fit"
        >
          {{ copy.contact }}
        </a>
      </footer>
    </div>
  </section>
</template>

<script setup>
import { computed, inject, nextTick, onMounted, onUnmounted, ref } from 'vue';
import FeaturedGameProject from '../components/gamedev/FeaturedGameProject.vue';
import RobloxGameDev from './RobloxGameDev.vue';
import { gameDevEngineSections, gameDevMeta, gameDevProjects, gameDevTiers } from '../data/gameDevProjects.js';

const language = inject('language', { currentLanguage: ref('en') });
const currentLanguage = language.currentLanguage ?? ref('en');
const lang = computed(() => (currentLanguage.value === 'es' ? 'es' : 'en'));

const selectedEngine = ref('all');
const meta = computed(() => gameDevMeta[lang.value]);

const showsEngine = (id) => selectedEngine.value === 'all' || selectedEngine.value === id;

// Roblox lives in its own component: its client project is paid work, the rest is case studies.
const visibleTiers = computed(() =>
  gameDevTiers
    .map((tier) => {
      const projects = gameDevProjects.filter((p) => p.tier === tier.id && showsEngine(p.engineFamily));
      const roblox = tier.id !== 'lab' && showsEngine('roblox');
      return { ...tier, projects, roblox, count: projects.length + (roblox && tier.id === 'paid' ? 1 : 0) };
    })
    .filter((tier) => tier.count > 0)
);

// Each engine has its own anchor (/game-dev#unity, #godot, #unreal, #roblox) that
// filters the page to that engine; no anchor shows every engine.
const engineIds = gameDevEngineSections.map((section) => section.id);

const selectEngine = (id) => {
  selectedEngine.value = id;
  window.history.replaceState(null, '', id === 'all' ? window.location.pathname : `#${id}`);
};

const applyHash = () => {
  const id = window.location.hash.slice(1);
  if (!engineIds.includes(id)) return;
  selectedEngine.value = id;
  nextTick(() => document.getElementById('game-dev-work')?.scrollIntoView());
};

onMounted(() => {
  applyHash();
  window.addEventListener('hashchange', applyHash);
});

onUnmounted(() => window.removeEventListener('hashchange', applyHash));

const copy = computed(() =>
  lang.value === 'es'
    ? {
        back: 'Volver al portafolio',
        modeling: 'Assets',
        contact: 'Contactar para un proyecto',
        engineFilterLabel: 'Filtrar proyectos por motor',
        allEngines: 'Todos los motores',
        projectSingular: 'Proyecto',
        projectPlural: 'Proyectos',
      }
    : {
        back: 'Back to Portfolio',
        modeling: 'Assets',
        contact: 'Discuss a project',
        engineFilterLabel: 'Filter projects by engine',
        allEngines: 'All Engines',
        projectSingular: 'Project',
        projectPlural: 'Projects',
      }
);
</script>
