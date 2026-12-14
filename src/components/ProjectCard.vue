<template>
  <!-- Compact project card: picture, title, one line and a few tags. Everything else opens on demand. -->
  <article class="project-card border-2 border-white bg-black/70 flex flex-col h-full">
    <button
      type="button"
      class="project-card-media relative block w-full aspect-video overflow-hidden bg-black border-b border-white/20 cursor-pointer"
      :aria-label="`${moreLabel}: ${title}`"
      @click="emit('open')"
    >
      <span v-if="images.length > 1" class="flex h-full w-full gap-1 bg-black">
        <img
          v-for="image in images"
          :key="image"
          :src="image"
          alt=""
          loading="lazy"
          decoding="async"
          class="min-w-0 flex-1 h-full object-cover object-top"
        />
      </span>
      <img
        v-else-if="images.length === 1"
        :src="images[0]"
        :alt="imageAlt"
        loading="lazy"
        decoding="async"
        class="w-full h-full object-cover"
      />
      <span v-else class="flex h-full w-full items-center justify-center p-4">
        <slot name="media" />
      </span>
      <span
        v-if="mediaBadge"
        class="absolute bottom-2 right-2 bg-black/80 border border-white/30 px-2 py-0.5 text-[10px] text-white/85"
        aria-hidden="true"
      >
        {{ mediaBadge }}
      </span>
    </button>

    <div class="p-4 sm:p-5 flex flex-col flex-1">
      <div class="flex flex-wrap items-center gap-2 mb-3">
        <span
          v-if="badge"
          class="bg-white text-black px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em]"
        >
          {{ badge }}
        </span>
        <span v-if="eyebrow" class="text-[10px] uppercase tracking-[0.18em] text-white/50">{{ eyebrow }}</span>
      </div>

      <h3 class="text-lg sm:text-xl font-bold manga-text leading-tight">{{ title }}</h3>
      <p class="mt-2 text-sm text-white/65 leading-relaxed">{{ summary }}</p>

      <div v-if="tags.length" class="mt-4 flex flex-wrap gap-1.5">
        <span
          v-for="tag in tags.slice(0, 4)"
          :key="tag"
          class="border border-white/25 px-2 py-0.5 text-[11px] text-white/70"
        >
          {{ tag }}
        </span>
      </div>

      <button
        type="button"
        class="mt-auto pt-5 self-start text-xs sm:text-sm text-white underline underline-offset-4 decoration-white/40 hover:decoration-white cursor-pointer"
        @click="emit('open')"
      >
        {{ moreLabel }} →
      </button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: { type: String, required: true },
  summary: { type: String, default: '' },
  image: { type: [String, Array], default: () => [] }, // one picture, or a few side by side (phone screens)
  imageAlt: { type: String, default: '' },
  badge: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  tags: { type: Array, default: () => [] },
  mediaBadge: { type: String, default: '' },
  moreLabel: { type: String, default: 'See more' },
});

const emit = defineEmits(['open']);

const images = computed(() => (Array.isArray(props.image) ? props.image : [props.image]).filter(Boolean));
</script>

<style scoped>
.project-card {
  box-shadow: 5px 5px 0 rgba(255, 255, 255, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 8px 8px 0 rgba(255, 255, 255, 0.15);
}

.project-card-media img {
  transition: transform 0.5s ease;
}

.project-card-media:hover img {
  transform: scale(1.03);
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .project-card-media img {
    transition: none;
  }

  .project-card:hover,
  .project-card-media:hover img {
    transform: none;
  }
}
</style>
