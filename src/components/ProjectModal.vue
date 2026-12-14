<template>
  <!-- Full project details, opened on demand from a project card. -->
  <Teleport to="body">
    <div
      v-if="open"
      class="project-modal fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      :aria-label="label"
      @click.self="close"
      @keydown.esc.stop="close"
    >
      <button
        type="button"
        class="fixed top-3 right-3 sm:top-5 sm:right-5 z-[91] border border-white/40 bg-black/85 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white/80 hover:bg-white hover:text-black transition-colors cursor-pointer"
        @click="close"
      >
        {{ closeLabel }} ✕
      </button>

      <div class="min-h-full flex items-start justify-center px-3 py-14 sm:px-6 sm:py-16" @click.self="close">
        <div ref="panelRef" tabindex="-1" class="w-full max-w-5xl outline-none">
          <slot />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';

const props = defineProps({
  open: { type: Boolean, default: false },
  label: { type: String, default: '' },
  closeLabel: { type: String, default: 'Close' },
});

const emit = defineEmits(['close']);

const panelRef = ref(null);
let opener = null;

// Lock the page on <html> so a gallery lightbox opened inside (which toggles <body>) can't unlock it.
function lock(on) {
  if (typeof document !== 'undefined') document.documentElement.style.overflow = on ? 'hidden' : '';
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      opener = document.activeElement;
      lock(true);
      await nextTick();
      panelRef.value?.focus();
    } else {
      lock(false);
      opener?.focus?.();
    }
  }
);

function close() {
  emit('close');
}

onBeforeUnmount(() => {
  if (props.open) lock(false);
});
</script>
