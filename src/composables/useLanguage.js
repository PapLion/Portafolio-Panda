import { ref, computed, watch } from 'vue';

const translations = {
  es: {
    // Navbar
    "nav.home": "Inicio",
    "nav.about": "Sobre Mi",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.gamedev": "Game Dev",
    "nav.modeling": "Assets",
    "nav.contact": "Contacto",
    "nav.sections": "Secciones de esta pagina",
    "nav.cv": "CV",
    "nav.download.cv": "Descargar CV",

    // Hero
    "hero.title": "Danilo Lopez",
    "hero.subtitle": "Desarrollador Roblox | Full-Stack | Apps web, de escritorio y móviles",
    "hero.description": "Programo sistemas de juego en Roblox y construyo apps web, de escritorio y móviles para clientes.",
    "hero.projects": "Ver Proyectos",
    "hero.contact": "Contactarme",
    "hero.cv": "Descargar CV",

    // About
    "about.title": "Sobre Mi",
    "about.intro":
      "Soy Danilo López, desarrollador de 19 años en Ecuador y llevo unos cinco años programando. Trabajo como freelance para varios estudios de juegos de Roblox, sobre todo BloxTop, donde mi rol es programación y scripting.",
    "about.approach":
      "En los proyectos de clientes trabajo full-stack: arquitectura, implementación y comunicación con el cliente. Eso abarca juegos de Roblox, apps de escritorio con Electron, la tienda Shopify Hydrogen de BloxTop, una plataforma de clipping y una wallet cripto móvil. Desde diciembre de 2026 también soy desarrollador en prácticas en un estudio de Roblox.",
    "about.philosophy.title": "Cómo trabajo",
    "about.philosophy.text":
      "Entrego por partes que el cliente puede probar y ajusto con lo que me dice después de cada prueba. Prefiero entender qué quiere construir antes de escribir código.",
    "about.beyond.title": "Fuera del trabajo con clientes",
    "about.beyond.text":
      "Estudio Computación en Línea en la Universidad Agraria del Ecuador y hago proyectos propios: prototipos de juego en Unity, Godot y Unreal, y Neo, un modelo de lenguaje bilingüe.",

    // Skills — domain pillars
    "skills.title": "Mis Conocimientos",
    "skills.pillar.game.title": "Desarrollo de juegos",
    "skills.pillar.game.desc": "Mi trabajo principal: sistemas de gameplay en Roblox para estudios y prototipos propios en otros motores.",
    "skills.pillar.fullstack.title": "Web, escritorio y móvil",
    "skills.pillar.fullstack.desc": "Apps completas para clientes: tiendas web, apps de escritorio y apps móviles.",
    "skills.pillar.data.title": "Backend y datos",
    "skills.pillar.data.desc": "APIs, bases de datos y despliegue para que todo funcione en producción.",
    "skills.pillar.ai.title": "Modelos de lenguaje e IA",
    "skills.pillar.ai.desc": "Entreno y evalúo Neo, mi propio modelo de lenguaje, y construyo herramientas sobre modelos de lenguaje.",

    // Case Studies
    "case_studies.title": "Casos de Estudio",
    "case_studies.stack": "Stack Tecnologico",
    "case_studies.overview": "Descripcion",
    "case_studies.highlights": "Puntos Clave",
    "case_studies.prev": "Caso anterior",
    "case_studies.next": "Caso siguiente",
    "case_studies.goto": "Ir al caso",
    "case_studies.nav": "Navegacion de casos de estudio",

    // Technologies (kept for backward compat in other components)
    "tech.title": "Tecnologias Utilizadas",
    "tech.frontend": "Frontend",
    "tech.backend": "Backend",
    "tech.databases": "Bases de Datos",
    "tech.multiplatform": "Multiplataforma",

    // Contact
    "contact.title": "Contacto",
    "contact.form.title": "Enviame un Mensaje",
    "contact.name": "Nombre",
    "contact.name.placeholder": "Tu nombre",
    "contact.name.error": "Por favor ingresa tu nombre",
    "contact.email": "Email",
    "contact.email.placeholder": "tu@email.com",
    "contact.email.error": "Por favor ingresa un email valido",
    "contact.message": "Mensaje",
    "contact.message.placeholder": "Tu mensaje...",
    "contact.message.error": "Por favor ingresa un mensaje",
    "contact.send": "Enviar Mensaje",
    "contact.sending": "Enviando...",
    "contact.success": "Mensaje enviado con exito! Gracias por contactarme.",
    "contact.error.generic": "Hubo un error al enviar el mensaje. Por favor, intentalo de nuevo.",
    "contact.social": "Redes Sociales",
    "contact.ready": "Listo para trabajar juntos?",
    "contact.available": "Estoy disponible para proyectos freelance y oportunidades de trabajo a tiempo completo.",
    "contact.download.cv": "Descargar mi CV",

    // Footer
    "footer.developed": "Desarrollado por Dani.pp",
    "footer.rights": "Todos los derechos reservados.",

    // Language Selector
    "language.select": "Seleccionar idioma",
    "language.en": "English",
    "language.es": "Espanol",

    // Loading Screen
    "loading.message": "Iniciando viaje espacial...",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.about": "About Me",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.gamedev": "Game Dev",
    "nav.modeling": "Assets",
    "nav.contact": "Contact",
    "nav.sections": "Sections on this page",
    "nav.cv": "Resume",
    "nav.download.cv": "Download Resume",

    // Hero
    "hero.title": "Danilo Lopez",
    "hero.subtitle": "Roblox Developer | Full-Stack | Web, Desktop & Mobile Apps",
    "hero.description": "I program game systems in Roblox and build web, desktop and mobile apps for clients.",
    "hero.projects": "View Projects",
    "hero.contact": "Contact Me",
    "hero.cv": "Download Resume",

    // About
    "about.title": "About Me",
    "about.intro":
      "I'm Danilo López, a 19-year-old developer based in Ecuador, and I've been programming for about five years. I work freelance for several Roblox game studios, mainly BloxTop, where my role is programming and scripting.",
    "about.approach":
      "On client projects I work full-stack: architecture, implementation and communication with the client. That covers Roblox games, Electron desktop apps, BloxTop's Shopify Hydrogen store, a clipping platform and a mobile crypto wallet. Since December 2026 I'm also a practice developer at a Roblox studio.",
    "about.philosophy.title": "How I work",
    "about.philosophy.text":
      "I deliver in pieces the client can test and adjust from their feedback after each test. I'd rather understand what they want to build before I write code.",
    "about.beyond.title": "Beyond client work",
    "about.beyond.text":
      "I study Computación en Línea (online computing) at Universidad Agraria del Ecuador and build my own projects: game prototypes in Unity, Godot and Unreal, and Neo, a bilingual language model.",

    // Skills — domain pillars
    "skills.title": "My Knowledge",
    "skills.pillar.game.title": "Game Development",
    "skills.pillar.game.desc": "My main work: gameplay systems in Roblox for studios, plus my own prototypes in other engines.",
    "skills.pillar.fullstack.title": "Web, Desktop & Mobile",
    "skills.pillar.fullstack.desc": "Complete apps for clients: web stores, desktop apps and mobile apps.",
    "skills.pillar.data.title": "Backend & Data",
    "skills.pillar.data.desc": "APIs, databases and deployment that keep everything running in production.",
    "skills.pillar.ai.title": "Language Models & AI",
    "skills.pillar.ai.desc": "I train and evaluate Neo, my own language model, and build tools on top of language models.",

    // Case Studies
    "case_studies.title": "Case Studies",
    "case_studies.stack": "Tech Stack",
    "case_studies.overview": "Overview",
    "case_studies.highlights": "Key Highlights",
    "case_studies.prev": "Previous case",
    "case_studies.next": "Next case",
    "case_studies.goto": "Go to case",
    "case_studies.nav": "Case study navigation",

    // Technologies (kept for backward compat in other components)
    "tech.title": "Technologies Used",
    "tech.frontend": "Frontend",
    "tech.backend": "Backend",
    "tech.databases": "Databases",
    "tech.multiplatform": "Multiplatform",

    // Contact
    "contact.title": "Contact",
    "contact.form.title": "Send Me a Message",
    "contact.name": "Name",
    "contact.name.placeholder": "Your name",
    "contact.name.error": "Please enter your name",
    "contact.email": "Email",
    "contact.email.placeholder": "your@email.com",
    "contact.email.error": "Please enter a valid email",
    "contact.message": "Message",
    "contact.message.placeholder": "Your message...",
    "contact.message.error": "Please enter a message",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent successfully! Thanks for reaching out.",
    "contact.error.generic": "An error occurred while sending your message. Please try again.",
    "contact.social": "Social Media",
    "contact.ready": "Ready to work together?",
    "contact.available": "I'm available for freelance projects and full-time job opportunities.",
    "contact.download.cv": "Download my Resume",

    // Footer
    "footer.developed": "Developed by Dani.pp",
    "footer.rights": "All rights reserved.",

    // Language Selector
    "language.select": "Select language",
    "language.en": "English",
    "language.es": "Espanol",

    // Loading Screen
    "loading.message": "Starting space journey...",
  },
};

export function createLanguageProvider() {
  const localeFromPath = typeof window !== 'undefined'
    ? window.location.pathname.match(/^\/(en|es)\/?$/)?.[1]
    : undefined;
  const currentLanguage = ref(localeFromPath || 'en');

  // Translation function - reads reactive ref internally
  const t = (key) => {
    const lang = currentLanguage.value;
    return translations[lang]?.[key] || key;
  };

  // Change language with SSR guard
  const setLanguage = (lang) => {
    if (lang === 'es' || lang === 'en') {
      currentLanguage.value = lang;
      if (typeof document !== 'undefined') document.documentElement.lang = lang;
      // Keep shared URLs and crawler-visible metadata aligned with the selected language.
      if (typeof window !== 'undefined' && /^\/(?:en|es)?\/?$/.test(window.location.pathname)) {
        const targetPath = '/' + lang;
        if (window.location.pathname !== targetPath) {
          try { window.localStorage.setItem('language', lang); } catch (e) { /* optional preference */ }
          window.location.assign(targetPath);
          return;
        }
      }
      // SSR guard for localStorage
      if (typeof window !== 'undefined' && window.localStorage) {
        try {
          localStorage.setItem('language', lang);
        } catch (e) {
          // localStorage not available or quota exceeded
          console.warn('Could not save language preference:', e);
        }
      }
    }
  };

  // Load saved language preference with SSR guard
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const savedLanguage = localStorage.getItem('language');
      if (!localeFromPath && savedLanguage && (savedLanguage === 'es' || savedLanguage === 'en')) {
        currentLanguage.value = savedLanguage;
      }
    } catch (e) {
      // localStorage not available
      console.warn('Could not load language preference:', e);
    }
  }

  // Return computed for currentLanguage to ensure reactivity in templates
  return {
    currentLanguage: computed(() => currentLanguage.value),
    t,
    setLanguage
  };
}
