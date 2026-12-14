<template>
  <section class="min-h-screen py-8 sm:py-10 md:py-12 bg-black/80" aria-labelledby="gamedev-title">
    <div class="container mx-auto px-4 max-w-6xl">
      <!-- Top Bar -->
      <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 mb-7 sm:mb-9">
        <a
          href="/"
          class="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors w-fit"
        >
          <span aria-hidden="true">←</span>
          <span>{{ copy.back }}</span>
        </a>

        <div class="flex items-center gap-4 sm:gap-5">
          <span class="hidden md:inline text-xs uppercase tracking-[0.3em] text-white/40">
            Dani.Dev / Game Dev
          </span>
          <a href="/assets" class="text-xs sm:text-sm text-white/60 hover:text-white transition-colors">
            {{ copy.modeling }} →
          </a>
          <LanguageSelector />
        </div>
      </div>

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

      <!-- Dedicated Engine Sections (Unity, Godot, Unreal, Roblox) -->
      <div class="space-y-14 sm:space-y-16">
        <section
          v-for="section in visibleSections"
          :key="section.id"
          :id="section.id"
          :aria-labelledby="`engine-section-${section.id}`"
          class="space-y-6"
        >
          <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-4 border-b border-white/25">
            <div>
              <p class="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-white/45">
                {{ section.badge }}
              </p>
              <h2
                :id="`engine-section-${section.id}`"
                class="mt-1 text-2xl sm:text-3xl font-bold manga-text"
              >
                {{ section.title[lang] }}
              </h2>
              <p class="mt-2 text-xs sm:text-sm text-white/65 max-w-2xl">
                {{ section.subtitle[lang] }}
              </p>
            </div>
            <span v-if="section.projects.length" class="text-[11px] uppercase tracking-[0.2em] text-white/45 shrink-0">
              {{ section.projects.length }} {{ section.projects.length === 1 ? copy.projectSingular : copy.projectPlural }}
            </span>
          </div>

          <RobloxGameDev v-if="section.id === 'roblox'" />

          <div v-else class="space-y-10 sm:space-y-12">
            <FeaturedGameProject
              v-for="project in section.projects"
              :key="project.id"
              :project="project"
              :lang="lang"
            />
          </div>
        </section>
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
import LanguageSelector from '../components/LanguageSelector.vue';
import FeaturedGameProject from '../components/gamedev/FeaturedGameProject.vue';
import RobloxGameDev from './RobloxGameDev.vue';
import { gameDevEngineSections, gameDevMeta, gameDevProjects } from '../data/gameDevProjects.js';

const language = inject('language', { currentLanguage: ref('en') });
const currentLanguage = language.currentLanguage ?? ref('en');
const lang = computed(() => (currentLanguage.value === 'es' ? 'es' : 'en'));

const selectedEngine = ref('all');
const meta = computed(() => gameDevMeta[lang.value]);

const visibleSections = computed(() =>
  gameDevEngineSections
    .filter((section) => selectedEngine.value === 'all' || selectedEngine.value === section.id)
    .map((section) => ({
      ...section,
      projects: gameDevProjects.filter((p) => p.engineFamily === section.id),
    }))
    .filter((section) => section.projects.length > 0 || section.id === 'roblox')
);

// Each engine has its own anchor (/game-dev#unity, #godot, #unreal, #roblox);
// no anchor shows every engine.
const engineIds = gameDevEngineSections.map((section) => section.id);

const selectEngine = (id) => {
  selectedEngine.value = id;
  window.history.replaceState(null, '', id === 'all' ? window.location.pathname : `#${id}`);
};

const applyHash = () => {
  const id = window.location.hash.slice(1);
  if (!engineIds.includes(id)) return;
  selectedEngine.value = id;
  nextTick(() => document.getElementById(id)?.scrollIntoView());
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
