<template>
  <section class="min-h-screen py-8 sm:py-10 md:py-12 bg-black/80" aria-labelledby="neo-title">
    <div class="container mx-auto px-4 max-w-6xl">
      <!-- Top bar -->
      <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 mb-7 sm:mb-9">
        <a href="/" class="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors w-fit">
          <span aria-hidden="true">←</span>
          <span>{{ copy.back }}</span>
        </a>
        <div class="flex items-center gap-4 sm:gap-5">
          <span class="hidden md:inline text-xs uppercase tracking-[0.3em] text-white/40">Dani.Dev / Neo</span>
          <LanguageSelector />
        </div>
      </div>

      <!-- Hero -->
      <header class="border-t border-white/20 pt-6 sm:pt-8 mb-12 sm:mb-16">
        <p class="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-white/45">{{ copy.eyebrow }}</p>
        <h1 id="neo-title" class="mt-3 text-5xl sm:text-6xl md:text-7xl font-bold manga-text leading-none">Neo</h1>
        <p class="mt-4 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">{{ copy.tagline }}</p>
        <div class="mt-8 grid grid-cols-2 md:grid-cols-4 border border-white/25">
          <div v-for="stat in copy.stats" :key="stat.label" class="p-4 sm:p-5 border-white/15 [&:not(:last-child)]:border-r">
            <div class="text-2xl sm:text-3xl font-bold">{{ stat.value }}</div>
            <div class="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.14em] text-white/50">{{ stat.label }}</div>
          </div>
        </div>
      </header>

      <!-- What it does -->
      <section class="mb-14 sm:mb-16" aria-labelledby="neo-does">
        <p class="text-xs uppercase tracking-[0.3em] text-white/40">{{ copy.doesEyebrow }}</p>
        <h2 id="neo-does" class="mt-2 text-2xl sm:text-3xl font-bold">{{ copy.doesTitle }}</h2>
        <div class="mt-5 flex flex-wrap gap-2" role="tablist">
          <button
            v-for="(cap, i) in copy.caps"
            :key="cap.name"
            type="button"
            role="tab"
            :aria-selected="activeCap === i"
            @click="activeCap = i"
            :class="chip(activeCap === i)"
          >{{ cap.name }}</button>
        </div>
        <div class="manga-panel mt-4 border border-white/35 p-5 sm:p-7 grid md:grid-cols-[1fr_1fr] gap-6 items-center">
          <div>
            <h3 class="text-xl sm:text-2xl font-bold">{{ cap.title }}</h3>
            <p class="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">{{ cap.text }}</p>
          </div>

          <!-- bilingual -->
          <div v-if="cap.kind === 'lang'" class="space-y-3 text-sm">
            <div v-for="row in cap.demo" :key="row[1]" class="border border-white/20 px-4 py-3 flex items-center gap-4">
              <span class="text-[10px] tracking-[0.2em] text-white/45">{{ row[0] }}</span>
              <span class="flex-1 text-white/85">{{ row[1] }}</span>
              <span class="text-xs text-white/55">{{ row[2] }} tokens</span>
            </div>
          </div>

          <!-- tokenizer -->
          <div v-else-if="cap.kind === 'tok'">
            <div class="flex flex-wrap gap-2">
              <button v-for="(w, i) in tokens" :key="w[0]" type="button" @click="activeTok = i" :class="chip(activeTok === i, true)">{{ w[0] }}</button>
            </div>
            <div class="mt-5 space-y-3 text-xs text-white/60">
              <div>
                <div class="mb-1">{{ tokens[activeTok][1] }} bytes</div>
                <div class="flex gap-[3px]"><span v-for="n in tokens[activeTok][1]" :key="'b' + n" class="h-3 flex-1 max-w-4 bg-white/25"></span></div>
              </div>
              <div>
                <div class="mb-1 text-white">{{ tokens[activeTok][2] }} tokens</div>
                <div class="flex gap-[3px]"><span v-for="n in tokens[activeTok][2]" :key="'t' + n" class="h-3 bg-white transition-all duration-500" :style="{ width: tokens[activeTok][1] / tokens[activeTok][2] * 1.1 + 'rem' }"></span></div>
              </div>
            </div>
          </div>

          <!-- reasoning -->
          <div v-else-if="cap.kind === 'steps'" class="font-mono text-sm space-y-2">
            <div v-for="(s, i) in cap.demo" :key="s" class="flex gap-3" :class="i === cap.demo.length - 1 ? 'text-white font-bold' : 'text-white/60'">
              <span class="text-white/30">{{ i + 1 }}</span><span>{{ s }}</span>
            </div>
            <div class="pt-2 text-[11px] text-white/35">{{ copy.exampleNote }}</div>
          </div>

          <!-- code -->
          <div v-else class="flex items-center gap-6">
            <div class="text-5xl sm:text-6xl font-bold">100%</div>
            <div class="text-sm text-white/60">{{ cap.demo }}</div>
          </div>
        </div>
      </section>

      <!-- Benchmarks -->
      <section class="mb-14 sm:mb-16" aria-labelledby="neo-bench">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="text-xs uppercase tracking-[0.3em] text-white/40">Benchmarks</p>
            <h2 id="neo-bench" class="mt-2 text-2xl sm:text-3xl font-bold">{{ copy.benchTitle }}</h2>
          </div>
          <div class="flex gap-2">
            <button type="button" @click="benchMode = 0" :class="chip(benchMode === 0)">{{ copy.benchModes[0] }}</button>
            <button type="button" @click="benchMode = 1" :class="chip(benchMode === 1)">{{ copy.benchModes[1] }}</button>
          </div>
        </div>
        <div class="mt-6 space-y-3">
          <div v-for="row in bench" :key="row[0].en" class="grid grid-cols-[9rem_1fr] sm:grid-cols-[13rem_1fr] items-center gap-3">
            <div class="text-xs sm:text-sm text-white/70">{{ row[0][lang] }}</div>
            <div class="relative h-6 border border-white/15">
              <div class="absolute inset-y-0 left-0 bg-white transition-all duration-700" :style="{ width: row[benchMode + 1] * 100 + '%' }"></div>
              <span class="absolute inset-y-0 flex items-center text-xs font-bold transition-all duration-700 pl-2"
                :class="row[benchMode + 1] > 0.85 ? 'text-black right-2' : 'text-white'"
                :style="row[benchMode + 1] > 0.85 ? {} : { left: row[benchMode + 1] * 100 + '%' }">{{ fmt(row[benchMode + 1]) }}</span>
            </div>
          </div>
        </div>
        <p class="mt-4 text-xs text-white/45 max-w-2xl">{{ copy.benchNote[benchMode] }}</p>
      </section>

      <!-- Family -->
      <section class="mb-14 sm:mb-16" aria-labelledby="neo-family">
        <p class="text-xs uppercase tracking-[0.3em] text-white/40">{{ copy.familyEyebrow }}</p>
        <h2 id="neo-family" class="mt-2 text-2xl sm:text-3xl font-bold">{{ copy.familyTitle }}</h2>
        <div class="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
          <button
            v-for="(m, i) in copy.family"
            :key="m.name"
            type="button"
            @click="activeModel = i"
            class="text-left border p-4 transition-colors cursor-pointer"
            :class="activeModel === i ? 'bg-white text-black border-white' : 'border-white/25 hover:border-white'"
          >
            <div class="text-[10px] uppercase tracking-[0.2em]" :class="activeModel === i ? 'text-black/60' : 'text-white/40'">{{ m.when }}</div>
            <div class="mt-2 text-lg font-bold">{{ m.name }}</div>
            <div class="text-sm" :class="activeModel === i ? 'text-black/70' : 'text-white/55'">{{ m.size }}</div>
          </button>
        </div>
        <p class="mt-4 text-sm sm:text-base text-white/75 max-w-3xl min-h-[3rem]">{{ copy.family[activeModel].text }}</p>
      </section>

      <!-- Comparison -->
      <section class="mb-14 sm:mb-16" aria-labelledby="neo-compare">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p class="text-xs uppercase tracking-[0.3em] text-white/40">{{ copy.compareEyebrow }}</p>
            <h2 id="neo-compare" class="mt-2 text-2xl sm:text-3xl font-bold">{{ copy.compareTitle }}</h2>
          </div>
          <div class="flex gap-2">
            <button type="button" @click="cmpMode = 0" :class="chip(cmpMode === 0)">{{ copy.compareModes[0] }}</button>
            <button type="button" @click="cmpMode = 1" :class="chip(cmpMode === 1)">{{ copy.compareModes[1] }}</button>
          </div>
        </div>
        <div class="mt-6 space-y-3">
          <div v-for="m in compareRows" :key="m.name" class="grid grid-cols-[9rem_1fr] sm:grid-cols-[13rem_1fr] items-center gap-3">
            <div class="text-xs sm:text-sm" :class="m.neo ? 'text-white font-bold' : 'text-white/70'">{{ m.name }}</div>
            <div class="relative h-6">
              <div class="absolute inset-y-0 left-0 transition-all duration-700" :class="m.neo ? 'bg-white' : 'bg-white/30'" :style="{ width: m.w + '%' }"></div>
              <span class="absolute inset-y-0 flex items-center text-xs pl-2 transition-all duration-700 whitespace-nowrap" :style="{ left: m.w + '%' }">{{ m.label }}</span>
            </div>
          </div>
        </div>
        <p class="mt-4 text-xs text-white/45 max-w-2xl">{{ copy.compareNote[cmpMode] }}</p>
      </section>

      <!-- Where it stands -->
      <section aria-labelledby="neo-status">
        <p class="text-xs uppercase tracking-[0.3em] text-white/40">{{ copy.statusEyebrow }}</p>
        <h2 id="neo-status" class="mt-2 text-2xl sm:text-3xl font-bold">{{ copy.statusTitle }}</h2>
        <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div v-for="(col, i) in copy.status" :key="col.title" class="border p-5" :class="i === 1 ? 'border-white manga-panel' : 'border-white/25'">
            <div class="text-[10px] uppercase tracking-[0.24em]" :class="i === 1 ? 'text-white' : 'text-white/45'">{{ col.title }}</div>
            <ul class="mt-3 space-y-2 text-sm text-white/75">
              <li v-for="item in col.items" :key="item" class="flex gap-2"><span class="text-white/35">—</span><span>{{ item }}</span></li>
            </ul>
          </div>
        </div>
        <p class="mt-8 text-xs text-white/35 max-w-3xl">{{ copy.footnote }}</p>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, inject, ref } from 'vue';
import LanguageSelector from '../components/LanguageSelector.vue';

const language = inject('language', { currentLanguage: ref('en') });
const currentLanguage = language.currentLanguage ?? ref('en');
const lang = computed(() => (currentLanguage.value === 'es' ? 'es' : 'en'));

const activeCap = ref(0);
const activeTok = ref(0);
const benchMode = ref(0);
const activeModel = ref(2);
const cmpMode = ref(0);

const chip = (on, small = false) => [
  small ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs uppercase tracking-[0.16em]',
  'border transition-colors cursor-pointer',
  on ? 'bg-white text-black border-white font-bold' : 'border-white/30 text-white/70 hover:border-white hover:text-white',
];

const fmt = (v) => `${Math.round(v * 1000) / 10}%`.replace('.', lang.value === 'es' ? ',' : '.');

// Bytes and tokens per word, from the NeoToken V1 audit.
const tokens = [
  ['deshacer', 8, 2],
  ['deshaciéndolo', 14, 5],
  ['reorganizaríamos', 17, 4],
  ['reorganization', 14, 3],
  ["wouldn't", 8, 4],
  ['itemCount', 9, 3],
];

// Phase 5A evaluation at 100M: [task, with the steps given, from scratch].
const bench = [
  [{ es: 'Álgebra lineal', en: 'Linear algebra' }, 1, 0.01],
  [{ es: 'Aritmética', en: 'Arithmetic' }, 0.905, 0.07],
  [{ es: 'Seguir el estado', en: 'State tracking' }, 0.895, 0],
  [{ es: 'Problemas verbales', en: 'Word problems' }, 0.895, 0.06],
  [{ es: 'Trazas de Python', en: 'Python traces' }, 0.84, 0],
  [{ es: 'Buscar clave-valor', en: 'Key-value recall' }, 0.815, 0.04],
  [{ es: 'Código con pruebas', en: 'Code with tests' }, 0.12, 0.01],
];

const compare = [
  { name: 'Neo V1', params: 100e6, data: 0.64e9, neo: true, p: '≈100M', d: { es: '0,64 mil M', en: '0.64B' } },
  { name: 'GPT-2 small', params: 124e6, data: null, p: '124M' },
  { name: 'SmolLM2-135M', params: 135e6, data: 2e12, p: '135M', d: { es: '2 billones', en: '2T' } },
  { name: 'Pythia-160M', params: 160e6, data: 300e9, p: '≈160M', d: { es: '300 mil M', en: '300B' } },
];
const compareRows = computed(() => {
  if (cmpMode.value === 0) {
    return compare.map((m) => ({ name: m.name, neo: m.neo, w: (m.params / 160e6) * 80, label: m.p }));
  }
  const lg = (v) => ((Math.log10(v) - 8) / (Math.log10(2e12) - 8)) * 80;
  return compare.filter((m) => m.data).map((m) => ({ name: m.name, neo: m.neo, w: lg(m.data), label: m.d[lang.value] }));
});

const content = {
  es: {
    back: 'Volver al portafolio',
    eyebrow: 'Modelo de lenguaje · V1 · Diciembre 2026',
    tagline: 'Un modelo de lenguaje bilingüe, entrenado desde cero por una sola persona, con su propio tokenizador y sus propios datos.',
    stats: [
      { value: '≈100M', label: 'Parámetros' },
      { value: '32K', label: 'Vocabulario propio' },
      { value: 'ES · EN', label: 'Idiomas' },
      { value: '0,64 mil M', label: 'Tokens por entrenamiento' },
    ],
    doesEyebrow: 'Capacidades',
    doesTitle: 'Qué hace Neo',
    caps: [
      { name: 'Bilingüe', kind: 'lang', title: 'Español e inglés desde el inicio', text: 'Entrenado con los dos idiomas en el mismo corpus y el mismo vocabulario, no traducido después.', demo: [['ES', 'reorganizaríamos', 4], ['EN', 'reorganization', 3]] },
      { name: 'Tokenizador', kind: 'tok', title: 'NeoToken: su propio vocabulario', text: 'BPE de 32K hecho para español e inglés. Decodifica exacto, byte a byte. Toca una palabra.' },
      { name: 'Razonamiento', kind: 'steps', title: 'Sigue cadenas de pasos', text: 'Con los pasos guía, llega a la respuesta correcta en casi todas las tareas de lógica y aritmética.', demo: ['x + 3 = 11', 'x = 11 − 3', 'x = 8'] },
      { name: 'Código', kind: 'code', title: 'Escribe Python válido', text: 'En la evaluación, todo el Python que generó se pudo analizar sin errores de sintaxis.', demo: 'del Python generado sin errores de sintaxis' },
    ],
    exampleNote: 'Ejemplo del tipo de tarea',
    benchTitle: 'Rendimiento por tarea',
    benchModes: ['Con pasos', 'Desde cero'],
    benchNote: ['Evaluación propia a 100M: Neo recibe los pasos y da la respuesta final.', 'Sin los pasos, Neo todavía no resuelve estas tareas. Es el próximo objetivo.'],
    familyEyebrow: 'Familia',
    familyTitle: 'Cómo llegó hasta aquí',
    family: [
      { when: '2026', name: 'Cryo', size: '≈206M', text: 'La primera arquitectura propia: dos flujos, memoria interna de 64 ranuras y cómputo adaptativo. De ahí salieron las ideas que siguen vivas.' },
      { when: 'Sep 2026', name: 'NeoToken V1', size: '32K tokens', text: 'Tokenizador estable y exacto para los dos idiomas, probado en más de 5.000 combinaciones.' },
      { when: 'Dic 2026', name: 'Neo V1', size: '≈100M', text: 'El modelo actual: transformer estándar, contexto largo y datos verificables generados por un motor propio.' },
      { when: 'Próximo', name: 'Neo V1 · 300M', size: '≈300M', text: 'El mismo diseño a mayor escala, cuando el currículo de datos esté calibrado.' },
    ],
    compareEyebrow: 'Contexto',
    compareTitle: 'Frente a modelos de su tamaño',
    compareModes: ['Parámetros', 'Datos'],
    compareNote: ['Tamaño parecido a los modelos pequeños más conocidos.', 'Entrenado con unas 3.000 veces menos datos que SmolLM2 (escala logarítmica). Cifras públicas de sus autores.'],
    statusEyebrow: 'Estado',
    statusTitle: 'En qué punto está',
    status: [
      { title: 'Listo', items: ['Tokenizador NeoToken V1', 'Base de 100M', 'Motor de datos verificable'] },
      { title: 'Ahora', items: ['Currículo de datos por materias', 'Mediciones más estables'] },
      { title: 'Siguiente', items: ['Resolver desde cero', 'Escala a 300M'] },
    ],
    footnote: 'Neo es un proyecto independiente en desarrollo y aún no está disponible al público. Las cifras salen de evaluaciones propias.',
  },
  en: {
    back: 'Back to portfolio',
    eyebrow: 'Language model · V1 · December 2026',
    tagline: 'A bilingual language model, trained from scratch by one person, with its own tokenizer and its own data.',
    stats: [
      { value: '≈100M', label: 'Parameters' },
      { value: '32K', label: 'Own vocabulary' },
      { value: 'ES · EN', label: 'Languages' },
      { value: '0.64B', label: 'Tokens per run' },
    ],
    doesEyebrow: 'Capabilities',
    doesTitle: 'What Neo does',
    caps: [
      { name: 'Bilingual', kind: 'lang', title: 'Spanish and English from day one', text: 'Trained on both languages in the same corpus and vocabulary, not translated afterwards.', demo: [['ES', 'reorganizaríamos', 4], ['EN', 'reorganization', 3]] },
      { name: 'Tokenizer', kind: 'tok', title: 'NeoToken: its own vocabulary', text: 'A 32K BPE built for Spanish and English. Decodes exactly, byte for byte. Tap a word.' },
      { name: 'Reasoning', kind: 'steps', title: 'Follows chains of steps', text: 'Given the guiding steps, it reaches the right answer on almost every logic and arithmetic task.', demo: ['x + 3 = 11', 'x = 11 − 3', 'x = 8'] },
      { name: 'Code', kind: 'code', title: 'Writes valid Python', text: 'In evaluation, all the Python it generated parsed without syntax errors.', demo: 'of generated Python with no syntax errors' },
    ],
    exampleNote: 'Example of the task type',
    benchTitle: 'Performance by task',
    benchModes: ['With steps', 'From scratch'],
    benchNote: ['In-house evaluation at 100M: Neo gets the steps and gives the final answer.', 'Without the steps, Neo cannot solve these tasks yet. That is the next goal.'],
    familyEyebrow: 'Family',
    familyTitle: 'How it got here',
    family: [
      { when: '2026', name: 'Cryo', size: '≈206M', text: 'The first in-house architecture: two streams, a 64-slot internal memory and adaptive compute. The ideas that are still alive came from it.' },
      { when: 'Sep 2026', name: 'NeoToken V1', size: '32K tokens', text: 'A stable, exact tokenizer for both languages, tested on more than 5,000 combinations.' },
      { when: 'Dec 2026', name: 'Neo V1', size: '≈100M', text: 'The current model: a standard transformer, long context and verifiable data from its own engine.' },
      { when: 'Next', name: 'Neo V1 · 300M', size: '≈300M', text: 'The same design at a larger scale, once the data curriculum is calibrated.' },
    ],
    compareEyebrow: 'Context',
    compareTitle: 'Next to models its size',
    compareModes: ['Parameters', 'Data'],
    compareNote: ['Similar size to the best-known small models.', 'Trained on about 3,000 times less data than SmolLM2 (log scale). Public figures from their authors.'],
    statusEyebrow: 'Status',
    statusTitle: 'Where it stands',
    status: [
      { title: 'Done', items: ['NeoToken V1 tokenizer', '100M base', 'Verifiable data engine'] },
      { title: 'Now', items: ['Subject-based data curriculum', 'More stable measurements'] },
      { title: 'Next', items: ['Solve from scratch', 'Scale to 300M'] },
    ],
    footnote: 'Neo is an independent project in development and is not publicly available yet. Figures come from in-house evaluations.',
  },
};

const copy = computed(() => content[lang.value]);
const cap = computed(() => copy.value.caps[activeCap.value]);
</script>
