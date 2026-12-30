<template>
  <section class="min-h-screen pt-24 sm:pt-28 pb-8 sm:pb-10 md:pb-12" aria-labelledby="neo-title">
    <div class="container mx-auto px-4 max-w-6xl">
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

          <!-- system stack -->
          <div v-else-if="cap.kind === 'steps'" class="font-mono text-sm space-y-2">
            <div v-for="(s, i) in cap.demo" :key="s" class="flex gap-3" :class="i === cap.demo.length - 1 ? 'text-white font-bold' : 'text-white/65'">
              <span class="text-white/30">{{ i + 1 }}</span><span>{{ s }}</span>
            </div>
            <div class="pt-2 text-[11px] text-white/35">{{ copy.exampleNote }}</div>
          </div>

          <!-- post-training & quantization -->
          <div v-else class="flex items-center gap-6">
            <div class="text-5xl sm:text-6xl font-bold">98%</div>
            <div class="text-sm text-white/65">{{ cap.demo }}</div>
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
              <li v-for="item in col.items" :key="item" class="flex gap-2"><span class="text-white/35">/</span><span>{{ item }}</span></li>
            </ul>
          </div>
        </div>
        <!-- Subtle project compute support -->
        <div class="mt-8 border border-white/25 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="max-w-xl">
            <p class="text-[10px] uppercase tracking-[0.26em] text-white/45">{{ copy.supportEyebrow }}</p>
            <h3 class="mt-1.5 text-base sm:text-lg font-bold text-white">{{ copy.supportTitle }}</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-white/65 leading-relaxed">{{ copy.supportText }}</p>
          </div>
          <a
            href="https://ko-fi.com/danipp"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center shrink-0 border border-white px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-white hover:bg-white hover:text-black transition-colors"
          >
            {{ copy.supportCta }}
          </a>
        </div>
        <p class="mt-8 text-xs text-white/35 max-w-3xl">{{ copy.footnote }}</p>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, inject, ref } from 'vue';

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

// Real 0-shot lm-eval benchmarks on Neo v1 304M: [task, 16B checkpoint, 9.4B checkpoint].
const bench = [
  [{ es: 'PIQA (sentido común)', en: 'PIQA (commonsense)' }, 0.6224, 0.6012],
  [{ es: 'ARC-Easy (ciencia)', en: 'ARC-Easy (science)' }, 0.4684, 0.4752],
  [{ es: 'XNLI Español', en: 'XNLI Spanish' }, 0.341, 0.3602],
  [{ es: 'OpenBookQA', en: 'OpenBookQA' }, 0.294, 0.304],
  [{ es: 'ARC-Challenge', en: 'ARC-Challenge' }, 0.2543, 0.2645],
  [{ es: 'ARC Español', en: 'ARC Spanish' }, 0.2402, 0.265],
  [{ es: 'Paridad GGUF Q8_0', en: 'GGUF Q8_0 top-1 parity' }, 0.9796, 0.9796],
];

const compare = [
  { name: 'Neo v1 (304M)', params: 304e6, data: 20e9, neo: true, p: '304M', d: { es: '~20 mil M', en: '~20B' } },
  { name: 'GPT-2 Medium', params: 355e6, data: 40e9, p: '355M', d: { es: '~40 mil M', en: '~40B' } },
  { name: 'SmolLM2-360M', params: 360e6, data: 4e12, p: '360M', d: { es: '4 billones', en: '4T' } },
  { name: 'Pythia-410M', params: 410e6, data: 300e9, p: '410M', d: { es: '300 mil M', en: '300B' } },
];
const compareRows = computed(() => {
  if (cmpMode.value === 0) {
    return compare.map((m) => ({ name: m.name, neo: m.neo, w: (m.params / 430e6) * 80, label: m.p }));
  }
  const lg = (v) => ((Math.log10(v) - 9.5) / (Math.log10(4e12) - 9.5)) * 78;
  return compare.filter((m) => m.data).map((m) => ({ name: m.name, neo: m.neo, w: lg(m.data), label: m.d[lang.value] }));
});

const content = {
  es: {
    back: 'Volver al portafolio',
    eyebrow: 'Ecosistema de IA local · 2026 -> 2027',
    tagline: 'Un año entero construyendo mi propia IA bilingüe desde cero. Empecé intentando crear mi propia arquitectura desde las bases, comprobé con datos que no superaba a un Transformer convencional y reconstruí el sistema completo hasta correr un asistente local con voz, memoria y avatar 3D en una mini PC sin GPU.',
    stats: [
      { value: '304M', label: 'Neo v1 denso' },
      { value: '32K / 49K', label: 'Tokenizadores propios' },
      { value: '7.5 GB', label: 'Corre en N100 sin GPU' },
      { value: '2.23B MoE', label: 'Siguiente paso 2027' },
    ],
    doesEyebrow: 'Sistema',
    doesTitle: 'Qué hay debajo de Neo',
    caps: [
      { name: 'Bilingüe', kind: 'lang', title: 'Español, inglés y código desde el inicio', text: 'Entrenado desde cero con español, inglés y código en el mismo corpus y vocabulario propio, pensado para correr offline en hardware modesto.', demo: [['ES', 'reorganizaríamos', 4], ['EN', 'reorganization', 3]] },
      { name: 'Tokenizador', kind: 'tok', title: 'NeoToken V1 y V2: vocabulario propio', text: 'BPE exacto byte a byte para español, inglés y código. V1 (32K) alimenta a Neo v1 y V2 (49K) ya está listo para Neo v2. Toca una palabra.' },
      { name: 'Ecosistema Kori', kind: 'steps', title: 'Mucho más que un modelo en terminal', text: 'Neo es el cerebro de un sistema modular diseñado para vivir en escritorio local (Kori primero, con Akemi y Sayomi después) sin depender de GPU dedicada.', demo: ['Neo 304M en GGUF Q8_0 (310 MB)', 'Granite 97M ONNX (memoria + red afectiva PANet)', '5 herramientas deterministas (Python, web, cálculo, notas, acciones)', 'Avatar 3D VRM en Tauri v2 + voz ONNX local'] },
      { name: 'Cuantización', kind: 'code', title: 'Post-training completo y export GGUF limpio', text: 'Incluye SFT híbrido, Short-CoT, Negative RAG, RFT verificado en sandbox de Python, GRPO, destilación on-policy y exportador GGUF propio con casi 98% de paridad top-1 frente a PyTorch.', demo: 'de paridad top-1 del export GGUF Q8_0 (310 MB) frente a PyTorch FP32 en CPU' },
    ],
    exampleNote: 'Stack real corriendo en mini PC Intel N100 (7.5 GB RAM, sin GPU)',
    benchTitle: 'Evaluación 0-shot real (lm-eval)',
    benchModes: ['Checkpoint 16B', 'Checkpoint 9.4B'],
    benchNote: [
      'Evaluación 0-shot estándar antes del enfriamiento final: WikiText bajó de 32,55 a 25,53 (-21,6% en perplejidad) y PIQA subió de 60,1% a 62,2%. A 304M ya se nota el techo de capacidad en razonamiento general, justo lo que motiva el salto a MoE.',
      'Referencia anterior a 9,4 mil millones de tokens (WikiText 32,55, PIQA 60,12%). Mostrar ambos puntos deja ver con transparencia dónde mejora y dónde choca un 304M.',
    ],
    familyEyebrow: 'Evolución 2026',
    familyTitle: 'Cómo llegó hasta aquí',
    family: [
      { when: 'Inicio 2026', name: 'Cryo', size: '≈206M', text: 'Intenté inventar mi propia arquitectura desde cero con dos flujos, memoria interna de 64 ranuras y cómputo adaptativo. Al auditarla con rigor frente a un Transformer convencional, no demostró ser mejor. Me quedé con la lección y reconstruí sin ego.' },
      { when: 'Mediados 2026', name: 'NeoToken V1 y V2', size: '32K -> 49K', text: 'Vocabularios BPE exactos byte a byte creados para español, inglés y código, acompañados de auditorías de curación y descontaminación de datos.' },
      { when: 'Fin 2026', name: 'Neo v1 + Kori', size: '304M · ~20B', text: 'Transformer denso entrenado desde cero con presupuesto indie (~$135 en créditos), post-training SOTA con herramientas y stack de escritorio local completo en una mini PC N100.' },
      { when: '2027', name: 'Neo v2 Mini-MoE', size: '2.23B total', text: 'Tras una ablación de 4 arquitecturas (Dense, Looped, Mini-MoE y MoE+Looped), Mini-MoE ganó en razonamiento STEM OOD con balanceo aux-loss-free. Pesa ~1,24 GB en Q4, compatible con llama.cpp, y suma MCP dinámico y Computer Use.' },
    ],
    compareEyebrow: 'Contexto',
    compareTitle: 'Eficiencia frente a modelos conocidos',
    compareModes: ['Parámetros', 'Tokens de entrenamiento'],
    compareNote: [
      'Tamaño de la misma liga que GPT-2 Medium, SmolLM2-360M y Pythia-410M.',
      'Escala logarítmica: Neo v1 entrena con unas 15 veces menos tokens que Pythia-410M y 200 veces menos que SmolLM2-360M (cifras públicas de sus autores).',
    ],
    statusEyebrow: 'Estado del proyecto',
    statusTitle: 'Qué tenemos entre manos',
    status: [
      { title: 'Construido en 2026', items: ['NeoToken V1 (32K) y V2 (49K)', 'Pipeline completo de Neo v1 (304M)', 'Desktop shell de Kori (3D VRM + voz ONNX + memoria)', 'Ablación de 4 arquitecturas validando Mini-MoE'] },
      { title: 'En marcha', items: ['Cierre y empaquetado de la primera versión funcional de Neo v1', 'Corpus v5 bilingüe, técnico y de ingeniería (~46,8B tokens)', 'Integración de Kori con Neo v1 en la mini PC N100'] },
      { title: 'Rumbo 2027', items: ['Entrenamiento de Neo v2 Mini-MoE (2,23B, ~600-717M activos)', 'Protocolo MCP dinámico, Skills y Computer Use (Windows y Linux)', 'Sumar a Akemi y Sayomi al mismo ecosistema local'] },
    ],
    supportEyebrow: 'Cómputo del proyecto',
    supportTitle: 'Apoya el entrenamiento de Neo v2',
    supportText: 'Neo es un proyecto independiente financiado con presupuesto propio. Si quieres ayudar a cubrir horas de GPU en la nube para entrenar Neo v2 (2.23B Mini-MoE), puedes apoyar el proyecto en Ko-fi.',
    supportCta: 'Apoyar el proyecto en Ko-fi ->',
    footnote: 'Neo es un proyecto independiente construido y auditado de forma abierta. Todas las métricas salen de ejecuciones reales propias con lm-eval y pruebas locales.',
  },
  en: {
    back: 'Back to portfolio',
    eyebrow: 'Local AI ecosystem · 2026 -> 2027',
    tagline: 'A full year building my own bilingual AI stack from scratch. I started by trying to design a custom architecture from the ground up, proved honestly that it did not beat a standard Transformer, and rebuilt cleanly until a full desktop assistant with voice, memory and a 3D avatar ran on a mini PC with no GPU.',
    stats: [
      { value: '304M', label: 'Neo v1 dense' },
      { value: '32K / 49K', label: 'Custom tokenizers' },
      { value: '7.5 GB', label: 'Runs on N100 CPU' },
      { value: '2.23B MoE', label: 'Next step 2027' },
    ],
    doesEyebrow: 'System',
    doesTitle: 'What sits under Neo',
    caps: [
      { name: 'Bilingual', kind: 'lang', title: 'Spanish, English and code from day one', text: 'Trained from scratch with Spanish, English and code in the same corpus and custom vocabulary, built to run offline on modest hardware.', demo: [['ES', 'reorganizaríamos', 4], ['EN', 'reorganization', 3]] },
      { name: 'Tokenizer', kind: 'tok', title: 'NeoToken V1 and V2: custom vocabulary', text: 'Byte-exact BPE built for Spanish, English and code. V1 (32K) powers Neo v1 and V2 (49K) is already trained for Neo v2. Tap a word.' },
      { name: 'Kori stack', kind: 'steps', title: 'More than a terminal model', text: 'Neo is the brain of a modular desktop companion stack (Kori first, with Akemi and Sayomi next) engineered to run without a dedicated GPU.', demo: ['Neo 304M in GGUF Q8_0 (310 MB)', 'Granite 97M ONNX (memory + PANet affective net)', '5 deterministic tools (Python sandbox, web, math, notes, actions)', 'Tauri v2 3D VRM avatar + local ONNX voice'] },
      { name: 'Quantization', kind: 'code', title: 'Full post-training and clean GGUF export', text: 'Includes hybrid SFT, Short-CoT, Negative RAG, sandbox-verified Python RFT, GRPO, on-policy distillation and a custom GGUF exporter with nearly 98% top-1 parity against PyTorch.', demo: 'top-1 parity of the GGUF Q8_0 export (310 MB) vs PyTorch FP32 on CPU' },
    ],
    exampleNote: 'Real stack running on an Intel N100 mini PC (7.5 GB RAM, no GPU)',
    benchTitle: 'Real 0-shot evaluation (lm-eval)',
    benchModes: ['16B checkpoint', '9.4B checkpoint'],
    benchNote: [
      'Standard 0-shot evaluation before the final cooldown: WikiText dropped from 32.55 to 25.53 (-21.6% perplexity) and PIQA rose from 60.1% to 62.2%. At 304M the capacity ceiling in broader reasoning is clear, which is what drives the move to MoE.',
      'Earlier checkpoint at 9.4B tokens (WikiText 32.55, PIQA 60.12%). Showing both points keeps the real progress and the 304M ceiling transparent.',
    ],
    familyEyebrow: '2026 journey',
    familyTitle: 'How it got here',
    family: [
      { when: 'Early 2026', name: 'Cryo', size: '≈206M', text: 'I tried inventing my own architecture from scratch with dual streams, 64-slot internal memory and adaptive compute. Rigorous testing showed it did not beat a conventional Transformer, so I dropped the ego and kept only what worked.' },
      { when: 'Mid 2026', name: 'NeoToken V1 & V2', size: '32K -> 49K', text: 'Byte-exact BPE tokenizers tailored for Spanish, English and code, backed by strict dataset curation and decontamination audits.' },
      { when: 'Late 2026', name: 'Neo v1 + Kori', size: '304M · ~20B', text: 'Dense Transformer trained from scratch on an indie budget (~$135 in cloud credits), paired with SOTA post-training, tools and the full local Kori desktop runtime on an Intel N100.' },
      { when: '2027', name: 'Neo v2 Mini-MoE', size: '2.23B total', text: 'After a 4-arm ablation (Dense, Looped, Mini-MoE, MoE+Looped), Mini-MoE won on unseen STEM reasoning with aux-loss-free balancing. Around 1.24 GB in Q4, native llama.cpp layout, adding dynamic MCP and Computer Use.' },
    ],
    compareEyebrow: 'Context',
    compareTitle: 'Efficiency next to known baselines',
    compareModes: ['Parameters', 'Training tokens'],
    compareNote: [
      'Same parameter class as GPT-2 Medium, SmolLM2-360M and Pythia-410M.',
      'Log scale: Neo v1 trains on roughly 15x fewer tokens than Pythia-410M and 200x fewer than SmolLM2-360M (public figures from their authors).',
    ],
    statusEyebrow: 'Project status',
    statusTitle: 'What I am working on',
    status: [
      { title: 'Built in 2026', items: ['NeoToken V1 (32K) and V2 (49K)', 'End-to-end Neo v1 (304M) pipeline', 'Kori desktop shell (3D VRM + ONNX voice + memory)', '4-arm architecture ablation validating Mini-MoE'] },
      { title: 'In progress', items: ['Wrapping up and packaging the first working Neo v1 release for Kori', 'Bilingual and technical Corpus v5 (~46.8B audited tokens)', 'Bringing Kori and Neo v1 together on the N100 mini PC'] },
      { title: 'Heading into 2027', items: ['Training Neo v2 Mini-MoE (2.23B total, ~600-717M active)', 'Dynamic MCP, Skills and structured Computer Use (Windows and Linux)', 'Adding Akemi and Sayomi into the same local ecosystem'] },
    ],
    supportEyebrow: 'Project compute',
    supportTitle: 'Support Neo v2 training',
    supportText: 'Neo is an independent self-funded project. If you want to help cover cloud GPU hours for training Neo v2 (2.23B Mini-MoE), you can back the project on Ko-fi.',
    supportCta: 'Support the project on Ko-fi ->',
    footnote: 'Neo is an independent project built and audited in the open. All metrics come from real in-house lm-eval runs and local hardware benchmarks.',
  },
};

const copy = computed(() => content[lang.value]);
const cap = computed(() => copy.value.caps[activeCap.value]);
</script>
