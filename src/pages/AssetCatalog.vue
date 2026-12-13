<template>
  <div class="min-h-screen py-8 sm:py-10 md:py-12 bg-black/80">
    <div class="container mx-auto px-4 max-w-6xl">
      <!-- top bar -->
      <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 mb-7 sm:mb-9">
        <a href="/" class="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors w-fit">
          <span aria-hidden="true">←</span>
          <span>{{ copy.back }}</span>
        </a>

        <div class="flex items-center gap-4 sm:gap-5">
          <span class="hidden md:inline text-xs uppercase tracking-[0.3em] text-white/40">Dani.Dev / Assets</span>
          <a href="/roblox-gamedev" class="text-xs sm:text-sm text-white/60 hover:text-white transition-colors">Roblox / Game Dev →</a>
          <LanguageSelector />
        </div>
      </div>

      <!-- catalog intro -->
      <header class="border-t border-white/20 pt-6 sm:pt-8 mb-10 sm:mb-12">
        <p class="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-white/40">{{ copy.eyebrow }}</p>
        <h1 id="assets-title" class="mt-3 text-3xl sm:text-4xl md:text-[2.6rem] font-bold manga-text leading-[1.08]">{{ copy.title }}</h1>
        <p class="mt-5 max-w-2xl text-sm sm:text-base text-white/72 leading-relaxed">{{ copy.intro }}</p>
        <nav class="mt-6 flex flex-wrap gap-3" :aria-label="copy.sectionsLabel">
          <a href="#modelos" class="section-link">{{ copy.models }}</a>
          <a href="#ui" class="section-link">{{ copy.ui }}</a>
        </nav>
      </header>
    </div>

    <Modeling3D />
    <UiLibrary />
  </div>
  <Footer />
</template>

<script setup>
import { computed, inject, nextTick, onMounted, onUnmounted, ref } from 'vue';
import LanguageSelector from '../components/LanguageSelector.vue';
import Footer from '../components/Footer.vue';
import Modeling3D from './Modeling3D.vue';
import UiLibrary from './UiLibrary.vue';

const language = inject('language', { currentLanguage: ref('en') });
const currentLanguage = language.currentLanguage ?? ref('en');
const lang = computed(() => (currentLanguage.value === 'es' ? 'es' : 'en'));

const content = {
  en: {
    back: 'Back to Dani.Dev',
    eyebrow: 'Asset catalog',
    title: 'My own assets',
    intro: '3D models I make on my own, outside client work, plus Roblox UI: PIVOT is mine, and two experimental collections are scripted with AI. Each piece is shown as it is, with its real triangle counts, parts and states.',
    sectionsLabel: 'Catalog sections',
    models: '3D Models',
    ui: 'UI',
  },
  es: {
    back: 'Volver a Dani.Dev',
    eyebrow: 'Catálogo de assets',
    title: 'Assets propios',
    intro: 'Modelos 3D que hago por mi cuenta, aparte del trabajo con clientes, y UI para Roblox: PIVOT es mía y dos colecciones experimentales están scripteadas con IA. Cada pieza se muestra tal cual, con sus triángulos, piezas y estados reales.',
    sectionsLabel: 'Secciones del catálogo',
    models: 'Modelos 3D',
    ui: 'UI',
  },
};

const copy = computed(() => content[lang.value]);

let previousTitle = '';
onMounted(async () => {
  previousTitle = document.title;
  document.title = 'Asset Catalog · 3D & UI | Dani.Dev';
  // Old /ui links land on the UI section of the catalog.
  if (window.location.pathname.replace(/\/+$/, '') === '/ui' && !window.location.hash) {
    await nextTick();
    document.getElementById('ui')?.scrollIntoView({ block: 'start' });
  }
});

onUnmounted(() => {
  document.title = previousTitle;
});
</script>

<style scoped>
.section-link {
  display: inline-flex;
  align-items: center;
  border: 2px solid #fff;
  padding: 0.55rem 1rem;
  font-size: 0.875rem;
  font-weight: 500;
  transition: background-color 200ms ease, color 200ms ease;
}

.section-link:hover {
  background: #fff;
  color: #000;
}

a:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
</style>
