<template>
  <section id="modeling" class="py-12 sm:py-16 border-b border-white/20 relative" aria-labelledby="modeling-teaser-title">
    <div class="container mx-auto px-4">
      <ModelingShowcase :slugs="homeHighlights" :content="content" heading-id="modeling-teaser-title" />
    </div>
  </section>
</template>

<script setup>
import ModelingShowcase from './modeling/ModelingShowcase.vue';
import { homeHighlights } from '../data/models3d.js';

const content = {
  en: {
    eyebrow: 'Asset catalog',
    title: 'My own assets',
    text: '3D models I make on my own: stylized low/mid poly weapons, props, vehicles and characters, plus Roblox UI collections (PIVOT, and two experimental ones scripted with AI).',
    cta: 'Open the catalog',
    open: 'open in the asset catalog',
  },
  es: {
    eyebrow: 'Catálogo de assets',
    title: 'Assets propios',
    text: 'Modelos 3D que hago por mi cuenta: armas, props, vehículos y personajes low/mid poly estilizados, y colecciones de UI para Roblox (PIVOT, y dos experimentales scripteadas con IA).',
    cta: 'Ver el catálogo',
    open: 'abrir en el catálogo de assets',
  },
};
</script>
