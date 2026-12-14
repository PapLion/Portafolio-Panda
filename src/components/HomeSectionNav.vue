<template>
  <!-- Navigation for the home page's own sections; the shared header only links to pages. -->
  <nav class="border-b border-white/20 bg-black/60 backdrop-blur-sm" :aria-label="t('nav.sections')">
    <ul class="container mx-auto px-4 flex flex-wrap justify-center gap-2 sm:gap-3 py-4">
      <li v-for="item in items" :key="item.href">
        <a
          :href="item.href"
          class="inline-flex items-center border border-white/40 px-3 py-1.5 text-xs sm:text-sm text-white/80 hover:bg-white hover:text-black hover:border-white transition-colors"
        >
          {{ item.name }}
        </a>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { computed, inject } from 'vue';

const language = inject('language', { t: (key) => key });
const { t } = language;

const items = computed(() => [
  { name: t('nav.about'), href: '#about' },
  { name: t('nav.skills'), href: '#skills' },
  { name: t('nav.projects'), href: '#projects' },
  { name: t('nav.contact'), href: '#contact' },
]);
</script>
