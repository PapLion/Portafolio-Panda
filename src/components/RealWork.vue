<template>
  <section id="real-work" class="py-12 sm:py-16 md:py-20 border-b border-white/20 bg-black" aria-labelledby="real-work-title">
    <div class="container mx-auto px-4">
      <div class="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
        <p class="text-xs sm:text-sm uppercase tracking-[0.35em] text-white/50 mb-3">{{ copy.eyebrow }}</p>
        <h2 id="real-work-title" class="text-2xl sm:text-3xl md:text-4xl font-bold section-title">{{ copy.title }}</h2>
        <p class="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">{{ copy.intro }}</p>
      </div>

      <!-- Each client project is a compact card; the full write-up and gallery open on demand. -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
        <ProjectCard
          large
          v-for="project in projects"
          :key="project.title"
          :title="project.title"
          :summary="project.summary"
          :image="project.cover"
          :image-alt="project.gallery?.[0]?.caption ?? ''"
          :badge="project.badge"
          :eyebrow="project.category"
          :tags="project.stack"
          :media-badge="project.gallery?.length ? `${project.gallery.length} ${copy.shots}` : ''"
          :more-label="copy.more"
          @open="openTitle = project.title"
        />
      </div>

      <ProjectModal
        v-for="project in projects"
        :key="`detail-${project.title}`"
        :open="openTitle === project.title"
        :label="project.title"
        :close-label="copy.close"
        @close="openTitle = null"
      >
      <article class="manga-panel border-2 border-white bg-black/90 p-5 sm:p-7 relative overflow-hidden">
        <div class="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <div class="lg:w-[38%] flex flex-col justify-between">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-4">
                <span class="border border-white/50 px-2 py-1 text-[10px] sm:text-xs uppercase tracking-[0.2em]">{{ project.category }}</span>
                <span class="bg-white text-black px-2 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em]">{{ project.badge }}</span>
              </div>
              <h3 class="text-xl sm:text-2xl md:text-3xl font-bold manga-text">{{ project.title }}</h3>
              <p class="mt-3 text-xs sm:text-sm text-white/55">{{ project.role }}</p>
            </div>

            <div class="mt-6 flex flex-wrap gap-2">
              <span v-for="tech in project.stack" :key="tech" class="border border-white/25 px-2.5 py-1 text-xs text-white/75">{{ tech }}</span>
            </div>
          </div>

          <div class="lg:w-[62%] lg:border-l lg:border-white/20 lg:pl-8">
            <p class="text-sm sm:text-base text-white/80 leading-relaxed">{{ project.description }}</p>
            <ul class="mt-5 space-y-3">
              <li v-for="highlight in project.highlights" :key="highlight" class="flex gap-3 text-sm text-white/70 leading-relaxed">
                <span class="mt-2 block h-1.5 w-1.5 shrink-0 bg-white" aria-hidden="true"></span>
                <span>{{ highlight }}</span>
              </li>
            </ul>

            <div v-if="project.media?.length" class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a v-for="item in project.media" :key="item.src" :href="item.href || item.src" target="_blank" rel="noreferrer" class="block border border-white/20 overflow-hidden hover:border-white transition-colors">
                <img :src="item.src" :alt="item.alt" class="w-full aspect-video object-cover" loading="lazy" />
              </a>
            </div>

            <p v-if="project.note" class="mt-5 border border-white/20 bg-white/[0.03] px-3 py-2 text-xs sm:text-sm text-white/65 leading-relaxed">{{ project.note }}</p>

            <div v-if="project.gallery?.length" class="mt-6">
              <p class="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/45 mb-3">{{ copy.galleryTitle }}</p>
              <ProjectGallery
                :shots="project.gallery"
                :base-path="project.galleryPath"
                :featured="project.featuredShot === true"
                :label="project.title + ' — ' + copy.galleryTitle"
                :open-label="copy.enlarge"
                :prev-label="copy.prev"
                :next-label="copy.next"
                :close-label="copy.close"
              />
            </div>

            <div class="mt-6 flex flex-wrap gap-3">
              <a v-for="link in project.links" :key="link.href" :href="link.href" target="_blank" rel="noreferrer" class="inline-flex items-center border border-white px-3 py-2 text-xs sm:text-sm hover:bg-white hover:text-black transition-colors">
                {{ link.label }} ↗
              </a>
            </div>
          </div>
        </div>
      </article>
      </ProjectModal>

      <div class="mt-5 text-center sm:text-right">
        <a
          href="/game-dev#roblox"
          class="text-xs sm:text-sm text-white/45 hover:text-white transition-colors"
        >
          {{ copy.robloxRoutePrompt }}
          <span class="ml-1 text-white/70">{{ copy.robloxRouteCta }} →</span>
        </a>
      </div>

      <div v-if="testimonials.length" class="mt-10 sm:mt-12">
        <h3 class="text-xl sm:text-2xl font-bold mb-5">{{ copy.testimonialsTitle }}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <blockquote v-for="testimonial in testimonials" :key="testimonial.quote" class="border border-white/30 p-5 manga-panel">
            <p class="text-white/80 leading-relaxed">“{{ testimonial.quote }}”</p>
            <footer class="mt-4 text-xs text-white/50">— {{ testimonial.author }}</footer>
          </blockquote>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, inject, ref } from 'vue';
import ProjectGallery from './ProjectGallery.vue';
import ProjectCard from './ProjectCard.vue';
import ProjectModal from './ProjectModal.vue';

const language = inject('language', { currentLanguage: ref('en') });
const currentLanguage = language.currentLanguage ?? ref('en');

// Chimero captures are 1584×852, exported at 480 and 1200 px wide.
const chimeroShot = { thumbW: 480, thumbH: 258, largeW: 1200, largeH: 646, wide: true };

const content = {
  en: {
    eyebrow: 'Selected work',
    title: 'Flagship Project',
    intro: 'If you only have time to review one project, start here: real production work with broad contribution across the platform.',
    testimonialsTitle: 'Client feedback',
    robloxRoutePrompt: 'Looking for Roblox / Game Dev?',
    robloxRouteCta: 'Separate portfolio',
    galleryTitle: 'Screenshots',
    enlarge: 'Enlarge',
    prev: 'Previous',
    next: 'Next',
    close: 'Close',
    more: 'See more',
    shots: 'screenshots',
    project: {
      category: 'E-commerce / Automation',
      badge: 'Client project',
      title: 'BloxTop',
      role: 'Fullstack Developer · Production client project',
      summary: 'Live Shopify Hydrogen store for Roblox items: storefront, automated delivery, QA and SEO.',
      description: 'Fullstack contributor on a production Shopify Hydrogen platform for digital Roblox items, working across storefront engineering, automated delivery, commerce flows, QA, and technical SEO.',
      highlights: [
        'Production storefront work across UX, cart/locale flows, selectors, and checkout-facing fixes.',
        'Automated claim and delivery flows connecting Shopify state with item delivery.',
        'Production QA and technical SEO improvements for a live storefront.',
      ],
      stack: ['Shopify Hydrogen', 'Remix', 'TypeScript', 'GraphQL', 'Oxygen'],
      links: [{ label: 'Visit BloxTop', href: 'https://bloxtop.com' }],
      media: [],
    },
    bloxads: {
      category: 'Web platform / Creator payouts',
      badge: 'Client project',
      title: 'BloxAds',
      role: 'Fullstack Developer · Paid client project for the BloxTop team',
      summary: 'Clipping platform where creators post short videos for campaigns and get paid in Robux per views.',
      description: 'Built for the team behind BloxTop as separate paid work. Creators join campaigns, post clips on TikTok, YouTube Shorts or Instagram Reels, submit them for review and withdraw their earnings in Robux through a Game Pass. Admins run campaigns, review clips and process withdrawals from their own panel.',
      highlights: [
        'Campaigns with their own payout rules (Robux for every set number of views) and content types, all configured from the admin panel.',
        'Clip submission with manual review, a hold period before earnings unlock, and Robux withdrawals through Game Pass.',
        'Sign-in with Discord or Google, owner and admin roles, and the whole site in English and Spanish.',
      ],
      stack: ['React Router', 'React', 'TypeScript', 'Supabase', 'Postgres', 'Tailwind CSS', 'VPS'],
      links: [{ label: 'Visit BloxAds', href: 'https://bloxads.gg' }],
      media: [],
    },
    pucket: {
      category: "Mobile / Web3",
      badge: "Client project",
      title: 'Pucket',
      role: "Mobile & Web3 developer · Client engagement (~2 months)",
      summary: "Mobile crypto wallet and exchange for a client, on Ethereum testnets with live market data.",
      description: "Commissioned for a real client over approximately two months. I developed the mobile frontend, Web3 wallet and blockchain integration, and contributed to backend work. The portfolio version for iOS, Android and web demonstrates a self-custody wallet on Ethereum testnets, live CoinGecko market data and a local exchange ledger.",
      highlights: [
        "On-chain (testnets): BIP-39 wallet creation and import, encrypted key storage, ETH and ERC-20 balances, history, and EIP-1559 transactions prepared, signed on the device and broadcast, with confirmation tracking on Ethereum Sepolia and Base Sepolia.",
        "Live data: top-100 prices, search, asset details and historical charts from CoinGecko, with a bundled snapshot as offline fallback.",
        "Exchange engine: buy, sell, swap, top-ups, withdrawals and bill payments with fees, limits and validation, on a pure, tested ledger that keeps balances and history consistent. Payment rails are not connected, so no real money moves.",
        "Quality: strict TypeScript, 79 unit tests, integration tests against a local EVM and the public testnets, and end-to-end browser tests."
],
      stack: ['Expo', 'React Native', 'TypeScript', 'viem', 'Zustand', 'TanStack Query', 'Ethereum Sepolia'],
      gallery: [
        { id: '05-home', caption: "Home: exchange balance, on-chain wallet and daily brief" },
        { id: '07-market', caption: "Market: live top 100 from CoinGecko" },
        { id: '10-asset-chart-1y', caption: "Asset detail with an interactive one-year chart" },
        { id: '13-trade-review', caption: "Order review before confirming (exchange)" },
        { id: '15-swap', caption: "Swap between assets (exchange)" },
        { id: '20-wallet', caption: "Wallet: live Sepolia balances, block and gas (read-only address)" },
        { id: '21-wallet-history', caption: "On-chain transaction history from Blockscout" },
        { id: '22-transaction', caption: "Transaction detail with confirmations, read from Sepolia" },
        { id: '23-networks', caption: "Network switcher: Ethereum Sepolia and Base Sepolia" },
        { id: '24-receive', caption: "Receive with an EIP-681 QR code" },
        { id: '26-account', caption: "Account and settings" },
      ],
      links: [],
      media: [],
    },
    chimero: {
      category: 'Desktop / Data',
      badge: 'Client project',
      title: 'Chimero',
      role: 'Sole developer · Chamero client · ~6 months of recurring paid development',
      summary: 'Desktop app to track anything about your life, local-first, built over six months of paid work.',
      description: "Built and iterated on for client Chamero through approximately six months of recurring paid work, rather than as a one-off personal app. Desktop app for tracking anything about your life: mood, sleep, weight, training, food, symptoms, the people you see, and variables you define yourself. Everything lives in one SQLite file on your machine, with no accounts and no cloud.",
      highlights: [
        "Dashboard you compose: a 12-column grid where widgets drag, resize, make room for each other and come back exactly as you left them, built on pure, unit-tested layout functions.",
        "A form fitted to each kind of record (weigh-ins, workouts with sets and routines, meals, symptoms, books, people) plus a builder for your own trackers with templates, units, goals and custom fields. Quick Entry opens from anywhere with Alt+Q.",
        "Honest statistics: a day without a record is unknown, not zero. Comparisons report the sample size and p-value, and the pattern scan corrects for testing thousands of pairs so chance results are not presented as findings.",
        "Data safety: additive migrations, a copy before every upgrade, backup, restore and JSON/CSV export, all checked by end-to-end tests on the packaged app, including an upgrade from the previous release's database.",
      ],
      note: "Screenshots show a fictional profile generated through the app's own API. No personal data.",
      stack: ['Electron', 'React', 'TypeScript', 'SQLite', 'Drizzle ORM', 'TanStack Query', 'Tailwind CSS', 'Vitest'],
      gallery: [
        { id: 'today-dashboard', caption: "Today: a dashboard of widgets arranged by the user", ...chimeroShot },
        { id: 'dashboard-edit-mode', caption: "Edit mode: drag to move, drag a corner to resize", ...chimeroShot },
        { id: 'quick-entry-mood', caption: "Quick Entry (Alt+Q): a mood check-in in a few keystrokes", ...chimeroShot },
        { id: 'insights-dairy-bloating', caption: "Insights: dairy and next-day bloating, with the split behind the number", ...chimeroShot },
        { id: 'insights-sleep-mood', caption: "Insights: sleep and mood, and the patterns found across all trackers", ...chimeroShot },
        { id: 'tracker-weight', caption: "Weight: fitted trend, goal line and editable history", ...chimeroShot },
        { id: 'workout-entry', caption: "Logging a workout started from a saved routine", ...chimeroShot },
        { id: 'tracker-builder', caption: "Tracker builder, started from the Meditation template", ...chimeroShot },
        { id: 'custom-tracker-sleep', caption: "A custom Sleep tracker with its own statistics and goal", ...chimeroShot },
        { id: 'journal', caption: "Journal: every record, by day", ...chimeroShot },
        { id: 'people', caption: "People: birthdays, notes and reminders to get back in touch", ...chimeroShot },
        { id: 'today-light-theme', caption: "Light theme", ...chimeroShot },
      ],
      links: [{ label: 'Source on GitHub', href: 'https://github.com/PapLion/Chimero' }],
      media: [],
    },
  },
  es: {
    eyebrow: 'Trabajo seleccionado',
    title: 'Proyecto insignia',
    intro: 'Si solo tienes tiempo de revisar un proyecto, empieza por este: trabajo real en producción con participación transversal en la plataforma.',
    testimonialsTitle: 'Opiniones de clientes',
    robloxRoutePrompt: '¿Buscas Roblox / Game Dev?',
    robloxRouteCta: 'Portafolio aparte',
    galleryTitle: 'Capturas',
    enlarge: 'Ampliar',
    prev: 'Anterior',
    next: 'Siguiente',
    close: 'Cerrar',
    more: 'Ver más',
    shots: 'capturas',
    project: {
      category: 'E-commerce / Automatización',
      badge: 'Proyecto cliente',
      title: 'BloxTop',
      role: 'Desarrollador Fullstack · Proyecto cliente en producción',
      summary: 'Tienda Shopify Hydrogen en producción para ítems de Roblox: storefront, entrega automática, QA y SEO.',
      description: 'Participación fullstack en una plataforma Shopify Hydrogen en producción para ítems digitales de Roblox, cubriendo storefront, entrega automatizada, flujos de comercio, QA y SEO técnico.',
      highlights: [
        'Trabajo de storefront en UX, carrito/locales, selectores y fixes cercanos al checkout.',
        'Flujos automatizados de claim y delivery conectando el estado de Shopify con la entrega de ítems.',
        'QA de producción y mejoras de SEO técnico sobre una tienda en uso real.',
      ],
      stack: ['Shopify Hydrogen', 'Remix', 'TypeScript', 'GraphQL', 'Oxygen'],
      links: [{ label: 'Visitar BloxTop', href: 'https://bloxtop.com' }],
      media: [],
    },
    bloxads: {
      category: 'Plataforma web / Pagos a creadores',
      badge: 'Proyecto cliente',
      title: 'BloxAds',
      role: 'Desarrollador Fullstack · Proyecto pagado para el equipo de BloxTop',
      summary: 'Plataforma de clipping donde los creadores publican videos cortos para campañas y cobran en Robux por vistas.',
      description: 'Hecha para el equipo de BloxTop como trabajo pagado aparte. Los creadores se unen a campañas, publican clips en TikTok, YouTube Shorts o Instagram Reels, los envían a revisión y retiran lo ganado en Robux mediante un Game Pass. Los administradores gestionan campañas, revisan clips y procesan retiros desde su propio panel.',
      highlights: [
        'Campañas con sus propias reglas de pago (Robux por cada cierta cantidad de vistas) y tipos de contenido, todo configurable desde el panel de administración.',
        'Envío de clips con revisión manual, un periodo de espera antes de liberar lo ganado y retiros en Robux mediante Game Pass.',
        'Inicio de sesión con Discord o Google, roles de dueño y administrador, y todo el sitio en español e inglés.',
      ],
      stack: ['React Router', 'React', 'TypeScript', 'Supabase', 'Postgres', 'Tailwind CSS', 'VPS'],
      links: [{ label: 'Visitar BloxAds', href: 'https://bloxads.gg' }],
      media: [],
    },
    pucket: {
      category: "Móvil / Web3",
      badge: "Proyecto para cliente",
      title: 'Pucket',
      role: "Desarrollador móvil y Web3 · Encargo de cliente (~2 meses)",
      summary: "Wallet cripto y exchange móvil para un cliente, sobre testnets de Ethereum con datos de mercado en vivo.",
      description: "Encargo real para un cliente durante aproximadamente dos meses. Desarrollé el frontend móvil, la wallet y sus integraciones Web3 y blockchain, y contribuí también a parte del backend. La versión mostrada en el portafolio, hecha con Expo y React Native, incluye una wallet sobre testnets de Ethereum, datos de CoinGecko y un exchange local de demostración.",
      highlights: [
        "On-chain (testnets): creación e importación de wallet BIP-39, claves cifradas, saldos de ETH y ERC-20, historial, y transacciones EIP-1559 preparadas, firmadas en el dispositivo y difundidas, con seguimiento de confirmaciones en Ethereum Sepolia y Base Sepolia.",
        "Datos en vivo: precios del top 100, búsqueda, fichas y gráficos históricos de CoinGecko, con una instantánea incluida como respaldo sin conexión.",
        "Motor de exchange: compra, venta, swap, recargas, retiros y pago de servicios con comisiones, límites y validación, sobre un libro contable puro y probado que mantiene saldos e historial coherentes. Sin pasarelas de pago conectadas, por lo que no se mueve dinero real.",
        "Calidad: TypeScript estricto, 79 pruebas unitarias, pruebas de integración contra una EVM local y las testnets públicas, y pruebas end-to-end en navegador."
],
      stack: ['Expo', 'React Native', 'TypeScript', 'viem', 'Zustand', 'TanStack Query', 'Ethereum Sepolia'],
      gallery: [
        { id: '05-home', caption: "Home: saldo del exchange, wallet on-chain y resumen del día" },
        { id: '07-market', caption: "Market: top 100 en vivo desde CoinGecko" },
        { id: '10-asset-chart-1y', caption: "Ficha de activo con gráfico interactivo de un año" },
        { id: '13-trade-review', caption: "Revisión de la orden antes de confirmar (exchange)" },
        { id: '15-swap', caption: "Swap entre activos (exchange)" },
        { id: '20-wallet', caption: "Wallet: saldos, bloque y gas en vivo en Sepolia (dirección de solo lectura)" },
        { id: '21-wallet-history', caption: "Historial on-chain desde Blockscout" },
        { id: '22-transaction', caption: "Detalle de transacción con confirmaciones, leído de Sepolia" },
        { id: '23-networks', caption: "Selector de red: Ethereum Sepolia y Base Sepolia" },
        { id: '24-receive', caption: "Recibir con código QR EIP-681" },
        { id: '26-account', caption: "Cuenta y ajustes" },
      ],
      links: [],
      media: [],
    },
    chimero: {
      category: 'Escritorio / Datos',
      badge: 'Proyecto para cliente',
      title: 'Chimero',
      role: 'Desarrollador principal en solitario · Cliente Chamero · ~6 meses remunerados',
      summary: 'App de escritorio para registrar cualquier aspecto de tu vida, local, hecha en seis meses de trabajo pagado.',
      description: "Desarrollada y ampliada para el cliente Chamero durante aproximadamente seis meses de trabajo remunerado recurrente, no como un proyecto personal de una sola entrega. App de escritorio para registrar cualquier aspecto de tu vida: ánimo, sueño, peso, entrenamiento, comida, síntomas, las personas que ves y variables que defines tú. Todo vive en un archivo SQLite en tu equipo, sin cuentas ni nube.",
      highlights: [
        "Un dashboard que compones tú: una cuadrícula de 12 columnas donde los widgets se arrastran, cambian de tamaño, se hacen sitio entre sí y vuelven tal como los dejaste, sobre funciones de layout puras y probadas.",
        "Un formulario a la medida de cada tipo de registro (pesajes, entrenamientos con series y rutinas, comidas, síntomas, libros, personas) y un constructor de trackers propios con plantillas, unidades, metas y campos personalizados. Quick Entry se abre desde cualquier sitio con Alt+Q.",
        "Estadísticas honestas: un día sin registro es desconocido, no cero. Las comparaciones muestran el tamaño de la muestra y el p-valor, y el escaneo de patrones corrige por probar miles de pares para no presentar casualidades como hallazgos.",
        "Datos a salvo: migraciones solo aditivas, una copia antes de cada actualización, copia de seguridad, restauración y exportación JSON/CSV, todo comprobado con pruebas end-to-end sobre la app empaquetada, incluida la actualización desde la base de datos de la versión anterior.",
      ],
      note: "Las capturas muestran un perfil ficticio generado con la propia API de la app. Sin datos personales.",
      stack: ['Electron', 'React', 'TypeScript', 'SQLite', 'Drizzle ORM', 'TanStack Query', 'Tailwind CSS', 'Vitest'],
      gallery: [
        { id: 'today-dashboard', caption: "Hoy: un dashboard de widgets ordenado por el usuario", ...chimeroShot },
        { id: 'dashboard-edit-mode', caption: "Modo edición: arrastra para mover, arrastra una esquina para redimensionar", ...chimeroShot },
        { id: 'quick-entry-mood', caption: "Quick Entry (Alt+Q): registrar el ánimo en unas pocas teclas", ...chimeroShot },
        { id: 'insights-dairy-bloating', caption: "Insights: lácteos e hinchazón al día siguiente, con el desglose detrás del número", ...chimeroShot },
        { id: 'insights-sleep-mood', caption: "Insights: sueño y ánimo, y los patrones encontrados entre todos los trackers", ...chimeroShot },
        { id: 'tracker-weight', caption: "Peso: tendencia ajustada, línea de meta e historial editable", ...chimeroShot },
        { id: 'workout-entry', caption: "Registro de un entrenamiento a partir de una rutina guardada", ...chimeroShot },
        { id: 'tracker-builder', caption: "Constructor de trackers, desde la plantilla Meditation", ...chimeroShot },
        { id: 'custom-tracker-sleep', caption: "Un tracker de sueño propio con sus estadísticas y meta", ...chimeroShot },
        { id: 'journal', caption: "Diario: todos los registros, día a día", ...chimeroShot },
        { id: 'people', caption: "Personas: cumpleaños, notas y avisos para volver a hablar", ...chimeroShot },
        { id: 'today-light-theme', caption: "Tema claro", ...chimeroShot },
      ],
      links: [{ label: 'Código en GitHub', href: 'https://github.com/PapLion/Chimero' }],
      media: [],
    },
  },
};

const testimonials = ref([]);
// Title of the project whose details are open, or null.
const openTitle = ref(null);
const copy = computed(() => content[currentLanguage.value] ?? content.en);
const wide = { thumbW: 480, thumbH: 300, largeW: 1200, largeH: 750, wide: true };
const tall = { thumbW: 240, thumbH: 519, largeW: 390, largeH: 844 };
const bloxadsShots = {
  en: [
    { id: 'home-hero', caption: 'BloxAds home page: post videos, earn Robux', ...wide },
    { id: 'how-it-works', caption: 'How it works: join a campaign, post the clip, withdraw Robux', ...wide },
    { id: 'earnings-simulator', caption: 'Earnings simulator: what a clip could earn by views', ...wide },
  ],
  es: [
    { id: 'home-hero', caption: 'Inicio de BloxAds: publica videos y gana Robux', ...wide },
    { id: 'how-it-works', caption: 'Cómo funciona: únete a una campaña, publica el clip y retira Robux', ...wide },
    { id: 'earnings-simulator', caption: 'Simulador de ganancias: cuánto podría ganar un clip según sus vistas', ...wide },
  ],
};
const bloxtopShots = {
  en: [
    { id: 'home-hero-desktop', caption: 'BloxTop home page: hero, store entry point and live sales ticker', ...wide },
    { id: 'home-live-sales-how-it-works-desktop', caption: 'Home page: live sales feed and the three-step purchase flow', ...wide },
    { id: 'market-catalog-filters-desktop', caption: 'Blox Fruits catalog with category tabs, price range, rarity filters and sorting', ...wide },
    { id: 'market-search-desktop', caption: 'Catalog search narrowing results across categories', ...wide },
    { id: 'product-detail-desktop', caption: 'Product detail page with pricing, discount, description and add-to-cart', ...wide },
    { id: 'market-catalog-mobile', caption: 'Mobile catalog with filters, search and bottom navigation', ...tall },
    { id: 'product-detail-mobile', caption: 'Mobile product detail page', ...tall },
  ],
  es: [
    { id: 'home-hero-desktop', caption: 'Página de inicio de BloxTop: portada, acceso a la tienda y ventas en vivo', ...wide },
    { id: 'home-live-sales-how-it-works-desktop', caption: 'Inicio: ventas en vivo y el proceso de compra en tres pasos', ...wide },
    { id: 'market-catalog-filters-desktop', caption: 'Catálogo de Blox Fruits con categorías, rango de precio, filtros de rareza y orden', ...wide },
    { id: 'market-search-desktop', caption: 'Búsqueda en el catálogo filtrando resultados por categoría', ...wide },
    { id: 'product-detail-desktop', caption: 'Ficha de producto con precio, descuento, descripción y botón de carrito', ...wide },
    { id: 'market-catalog-mobile', caption: 'Catálogo móvil con filtros, búsqueda y navegación inferior', ...tall },
    { id: 'product-detail-mobile', caption: 'Ficha de producto en móvil', ...tall },
  ],
};
const projects = computed(() => {
  const lang = currentLanguage.value in bloxtopShots ? currentLanguage.value : 'en';
  return [
    { ...copy.value.project, gallery: bloxtopShots[lang], galleryPath: '/images/bloxtop', featuredShot: true, cover: '/images/bloxtop/home-hero-desktop-480.webp' },
    { ...copy.value.bloxads, gallery: bloxadsShots[lang], galleryPath: '/images/bloxads', featuredShot: true, cover: '/images/bloxads/home-hero-480.webp' },
    { ...copy.value.chimero, galleryPath: '/images/chimero', featuredShot: true, cover: '/images/chimero/today-dashboard-480.webp' },
    // Phone screens sit side by side on the card instead of one cropped screen.
    { ...copy.value.pucket, galleryPath: '/images/pucket', cover: ['05-home', '07-market', '10-asset-chart-1y'].map((id) => `/images/pucket/${id}-360.webp`) },
  ];
});
</script>
