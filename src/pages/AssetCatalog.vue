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
        </nav>
      </header>
    </div>

    <Modeling3D />

    <!-- UI experiments: folded away at the end, for whoever looks for them -->
    <div class="container mx-auto px-4 max-w-6xl mt-20 sm:mt-24">
      <button type="button" class="ui-toggle" :aria-expanded="showUi" aria-controls="ui" @click="showUi = !showUi">
        {{ showUi ? copy.uiHide : copy.uiShow }}
      </button>
    </div>
    <UiLibrary v-if="showUi" />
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
    intro: '3D models I make on my own, outside client work. Each piece is shown as it is, with its real triangle counts, parts and states.',
    sectionsLabel: 'Catalog sections',
    models: '3D Models',
    uiShow: 'UI experiments ›',
    uiHide: 'Hide UI experiments',
  },
  es: {
    back: 'Volver a Dani.Dev',
    eyebrow: 'Catálogo de assets',
    title: 'Assets propios',
    intro: 'Modelos 3D que hago por mi cuenta, aparte del trabajo con clientes. Cada pieza se muestra tal cual, con sus triángulos, piezas y estados reales.',
    sectionsLabel: 'Secciones del catálogo',
    models: 'Modelos 3D',
    uiShow: 'Experimentos de UI ›',
    uiHide: 'Ocultar experimentos de UI',
  },
};

const copy = computed(() => content[lang.value]);

// UI stays folded unless the visit comes from an old /ui link or a UI anchor.
const uiAnchors = ['#ui', '#urban', '#rpg', '#pivot'];
const showUi = ref(
  typeof window !== 'undefined' &&
    (window.location.pathname.replace(/\/+$/, '') === '/ui' || uiAnchors.includes(window.location.hash)),
);

let previousTitle = '';
onMounted(async () => {
  previousTitle = document.title;
  document.title = 'Asset Catalog · 3D Models | Dani.Dev';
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

.ui-toggle {
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  color: rgb(255 255 255 / 0.35);
  transition: color 200ms ease;
}

.ui-toggle:hover {
  color: rgb(255 255 255 / 0.7);
}

.ui-toggle:focus-visible,
a:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
</style>
