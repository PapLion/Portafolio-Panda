<template>
  <ul class="border-t border-white/15">
    <li v-for="project in projects" :key="project.id" class="border-b border-white/15">
      <details class="lab-item" @toggle="onToggle">
        <summary class="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3 cursor-pointer text-white/60 hover:text-white transition-colors">
          <span class="text-[10px] uppercase tracking-[0.18em] text-white/40 shrink-0">{{ project.engine }}</span>
          <span class="text-sm font-medium">{{ project.title[lang] }}</span>
          <span class="text-xs text-white/35">{{ project.mainDemo.duration }} · {{ labels.watch }}</span>
        </summary>

        <div class="pb-5 max-w-3xl">
          <p class="text-xs sm:text-sm text-white/55 leading-relaxed">{{ project.subtitle[lang] }}</p>

          <div class="mt-3 border border-white/20 bg-black overflow-hidden">
            <video
              :src="current(project).src"
              :poster="current(project).poster"
              controls
              playsinline
              muted
              preload="none"
              class="w-full aspect-video object-contain bg-black"
            ></video>
          </div>

          <div class="mt-3 flex flex-wrap items-center gap-2">
            <button
              v-for="video in videos(project)"
              :key="video.src"
              type="button"
              @click="selected[project.id] = video.src"
              :class="[
                'px-2 py-1 text-[11px] border transition-colors cursor-pointer',
                current(project).src === video.src
                  ? 'border-white/70 text-white'
                  : 'border-white/15 text-white/45 hover:text-white hover:border-white/40',
              ]"
            >
              {{ video.title[lang] }}
            </button>
            <a
              :href="project.repoUrl"
              target="_blank"
              rel="noreferrer"
              class="ml-auto text-[11px] text-white/45 hover:text-white underline underline-offset-4"
            >
              {{ labels.code }} ↗
            </a>
          </div>
        </div>
      </details>
    </li>
  </ul>
</template>

<script setup>
import { computed, reactive } from 'vue';

const props = defineProps({
  projects: { type: Array, required: true },
  lang: { type: String, default: 'en' },
});

const labels = computed(() =>
  props.lang === 'es' ? { watch: 'ver video', code: 'Código' } : { watch: 'watch video', code: 'Code' }
);

// Main demo first, then the shorter clips.
const videos = (project) => [project.mainDemo, ...(project.clips ?? [])];

const selected = reactive({});
const current = (project) =>
  videos(project).find((video) => video.src === selected[project.id]) ?? project.mainDemo;

// Closing a row stops its video.
const onToggle = (event) => {
  if (!event.target.open) event.target.querySelector('video')?.pause();
};
</script>

<style scoped>
.lab-item > summary {
  list-style: none;
}
.lab-item > summary::-webkit-details-marker {
  display: none;
}
.lab-item > summary::before {
  content: '+';
  width: 0.75rem;
  color: rgb(255 255 255 / 0.4);
}
.lab-item[open] > summary::before {
  content: '−';
}
</style>
