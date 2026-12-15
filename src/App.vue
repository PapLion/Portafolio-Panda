<template>
  <main ref="mainRef" class="min-h-screen text-white overflow-hidden relative">
    <!-- Space Background with stars, planets, and astronauts -->
    <SpaceBackground />

    <!-- Progress indicator -->
    <div class="fixed top-0 left-0 w-full h-1 z-50">
      <div
        class="h-full bg-white transition-all duration-300 ease-out"
        :style="{ width: `${scrollProgress * 100}%` }"
      ></div>
    </div>

    <div class="relative z-10">
      <Navbar />
      <GameDev v-if="isGameDevRoute" />
      <AssetCatalog v-else-if="isAssetsRoute" />
      <Neo v-else-if="isNeoRoute" />

      <template v-else>
        <Hero />
        <HomeSectionNav />
        <About />
        <RealWork />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </template>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, onUnmounted, inject } from 'vue';
import Navbar from './components/Navbar.vue';
import Hero from './components/Hero.vue';
import HomeSectionNav from './components/HomeSectionNav.vue';
import About from './components/About.vue';
import Skills from './components/Skills.vue';
import Projects from './components/Projects.vue';
import RealWork from './components/RealWork.vue';
import Contact from './components/Contact.vue';
import Footer from './components/Footer.vue';
import SpaceBackground from './components/SpaceBackground.vue';
import GameDev from './pages/GameDev.vue';
import AssetCatalog from './pages/AssetCatalog.vue';
import Neo from './pages/Neo.vue';

// Provide default value to prevent errors in tests or isolated rendering
const language = inject('language', { t: (key) => key });
const { t } = language;

const scrollProgress = ref(0);
const mainRef = ref(null);

const currentPath = typeof window !== 'undefined'
  ? (window.location.pathname.replace(/\/+$/, '') || '/')
  : '/';
// /roblox-gamedev is the old route; Roblox now lives in the Roblox section of /game-dev.
const isLegacyRobloxRoute = currentPath === '/roblox-gamedev';
if (isLegacyRobloxRoute) window.history.replaceState(null, '', '/game-dev#roblox');
const isGameDevRoute = currentPath === '/game-dev' || isLegacyRobloxRoute;
// /3d-modeling and /ui are the old routes; they open the same catalog.
const isAssetsRoute = ['/assets', '/3d-modeling', '/ui'].includes(currentPath);
const isNeoRoute = currentPath === '/neo';

const handleScroll = () => {
  if (!mainRef.value) return;

  const totalHeight = document.body.scrollHeight - window.innerHeight;
  // Prevent division by zero and NaN
  if (totalHeight <= 0) {
    scrollProgress.value = 0;
    return;
  }
  const progress = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
  scrollProgress.value = progress;
};

const initializeProgressBars = () => {
  const progressBars = document.querySelectorAll(".skill-progress");
  progressBars.forEach((bar) => {
    const width = bar.getAttribute("data-width");
    if (width) {
      bar.style.setProperty("--width", width);
    }
  });
};

onMounted(() => {
  // Use passive event listener for better performance
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Execute after DOM is completely loaded
  if (document.readyState === "complete") {
    initializeProgressBars();
  } else {
    window.addEventListener("load", initializeProgressBars);
  }
});

// Proper cleanup - registered at setup level, not nested inside onMounted
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("load", initializeProgressBars);
});
</script>
