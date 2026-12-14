<template>
  <div class="min-h-screen pt-24 sm:pt-28 pb-8 sm:pb-10 md:pb-12">
    <div class="container mx-auto px-4 max-w-6xl">
      <!-- catalog intro -->
      <header class="border-t border-white/20 pt-6 sm:pt-8 mb-10 sm:mb-12">
        <p class="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-white/40">{{ copy.eyebrow }}</p>
        <h1 id="assets-title" class="mt-3 text-3xl sm:text-4xl md:text-[2.6rem] font-bold manga-text leading-[1.08]">{{ copy.title }}</h1>
        <p class="mt-5 max-w-2xl text-sm sm:text-base text-white/72 leading-relaxed">{{ copy.intro }}</p>
        <nav class="mt-6 flex flex-wrap gap-3" :aria-label="copy.sectionsLabel">
          <a href="#modelos" class="section-link">{{ copy.models }}</a>
          <a href="#ui-experiments" class="section-link section-link-quiet" @click.prevent="openUi">{{ copy.uiNav }}</a>
        </nav>
      </header>
    </div>

    <Modeling3D />

    <!-- UI experiments: a quieter section at the end, folded until opened, but always in sight -->
    <div id="ui-experiments" class="container mx-auto px-4 max-w-6xl mt-20 sm:mt-24">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-4 border-b border-white/15">
        <div>
          <p class="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-white/40">{{ copy.uiEyebrow }}</p>
          <h2 class="mt-1 text-xl sm:text-2xl font-bold manga-text text-white/80">{{ copy.uiTitle }}</h2>
          <p class="mt-1 text-xs sm:text-sm text-white/50 max-w-2xl">{{ copy.uiText }}</p>
        </div>
        <button type="button" class="ui-toggle" :aria-expanded="showUi" aria-controls="ui" @click="showUi = !showUi">
          {{ showUi ? copy.uiHide : copy.uiShow }}
        </button>
      </div>
    </div>
    <UiLibrary v-if="showUi" />
  </div>
  <Footer />
</template>

<script setup>
import { computed, inject, nextTick, onMounted, onUnmounted, ref } from 'vue';
import Footer from '../components/Footer.vue';
import Modeling3D from './Modeling3D.vue';
import UiLibrary from './UiLibrary.vue';

const language = inject('language', { currentLanguage: ref('en') });
const currentLanguage = language.currentLanguage ?? ref('en');
const lang = computed(() => (currentLanguage.value === 'es' ? 'es' : 'en'));

const content = {
  en: {
    back: 'Back to Dani.pp',
    eyebrow: 'Asset catalog',
    title: 'My own assets',
    intro: '3D models I make on my own, outside client work. Each piece is shown as it is, with its real triangle counts, parts and states.',
    sectionsLabel: 'Catalog sections',
    models: '3D Models',
    uiNav: 'UI experiments',
    uiEyebrow: 'UI · Roblox',
    uiTitle: 'UI experiments',
    uiText: 'Interface collections for Roblox games: two experimental ones made with AI help, and PIVOT, my own.',
    uiShow: 'Show UI experiments',
    uiHide: 'Hide UI experiments',
  },
  es: {
    back: 'Volver a Dani.pp',
    eyebrow: 'Catálogo de assets',
    title: 'Assets propios',
    intro: 'Modelos 3D que hago por mi cuenta, aparte del trabajo con clientes. Cada pieza se muestra tal cual, con sus triángulos, piezas y estados reales.',
    sectionsLabel: 'Secciones del catálogo',
    models: 'Modelos 3D',
    uiNav: 'Experimentos de UI',
    uiEyebrow: 'UI · Roblox',
    uiTitle: 'Experimentos de UI',
    uiText: 'Colecciones de interfaz para juegos de Roblox: dos experimentales hechas con ayuda de IA y PIVOT, que es mía.',
    uiShow: 'Ver experimentos de UI',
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

// The header link opens the UI section and scrolls to it.
const openUi = async () => {
  showUi.value = true;
  await nextTick();
  document.getElementById('ui-experiments')?.scrollIntoView({ block: 'start' });
};

let previousTitle = '';
onMounted(async () => {
  previousTitle = document.title;
  document.title = 'Asset Catalog · 3D Models | Dani.pp';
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

.section-link-quiet {
  border-color: rgb(255 255 255 / 0.3);
  color: rgb(255 255 255 / 0.65);
}

.ui-toggle {
  align-self: flex-start;
  border: 1px solid rgb(255 255 255 / 0.35);
  padding: 0.45rem 0.9rem;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  color: rgb(255 255 255 / 0.7);
  transition: color 200ms ease, border-color 200ms ease;
  cursor: pointer;
}

.ui-toggle:hover {
  color: #fff;
  border-color: #fff;
}

.ui-toggle:focus-visible,
a:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
</style>
