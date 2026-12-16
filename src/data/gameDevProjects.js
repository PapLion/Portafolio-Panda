export const gameDevMeta = {
  en: {
    eyebrow: 'Gameplay Programming · Game Systems · Technical Development',
    title: 'Gameplay Engineering & Interactive Systems',
    intro:
      'Gameplay systems and interactive mechanics developed across game engines, with a focus on reusable architecture, responsive controls, combat systems, and real-world implementation challenges.',
    robloxCallout:
      'Looking for Roblox-specific client work and Luau systems?',
    robloxCta: 'View Roblox Experience',
  },
  es: {
    eyebrow: 'Programación de Gameplay · Sistemas de Juego · Desarrollo Técnico',
    title: 'Ingeniería de Gameplay & Sistemas Interactivos',
    intro:
      'Sistemas de gameplay y mecánicas interactivas desarrolladas en distintos motores, con foco en arquitectura reutilizable, controles responsivos, sistemas de combate y retos reales de implementación.',
    robloxCallout:
      '¿Buscas trabajos específicos para clientes en Roblox y sistemas en Luau?',
    robloxCta: 'Ver experiencia en Roblox',
  },
};

export const gameDevEngineSections = [
  {
    id: 'unity',
    label: 'Unity',
    badge: 'Unity 6.6 · C# · URP',
    title: {
      en: 'Unity Gameplay Engineering',
      es: 'Ingeniería de Gameplay en Unity',
    },
    subtitle: {
      en: 'Modular C# gameplay architectures, combat systems, URP presentation, and UI Toolkit interfaces.',
      es: 'Arquitecturas modulares de gameplay en C#, sistemas de combate, presentación URP e interfaces UI Toolkit.',
    },
  },
  {
    id: 'godot',
    label: 'Godot',
    badge: 'Godot 4.7 · GDScript · Forward+',
    title: {
      en: 'Godot Gameplay Engineering',
      es: 'Ingeniería de Gameplay en Godot',
    },
    subtitle: {
      en: 'Typed GDScript systems, first-person weapon mechanics, ballistics, and Blender viewmodel pipelines.',
      es: 'Sistemas en GDScript tipado, mecánicas de armas en primera persona, balística y pipelines con Blender.',
    },
  },
  {
    id: 'unreal',
    label: 'Unreal',
    badge: 'Unreal Engine 5.8 · C++ · Lumen',
    title: {
      en: 'Unreal Gameplay Engineering',
      es: 'Ingeniería de Gameplay en Unreal',
    },
    subtitle: {
      en: 'C++ gameplay systems, AI Perception, stealth mechanics, and Unreal Automation Tests.',
      es: 'Sistemas de gameplay en C++, AI Perception, mecánicas de sigilo y Unreal Automation Tests.',
    },
  },
  {
    id: 'roblox',
    label: 'Roblox',
    badge: 'Roblox Studio · Luau · Client / Server',
    title: {
      en: 'Roblox Gameplay Engineering',
      es: 'Ingeniería de Gameplay en Roblox',
    },
    subtitle: {
      en: 'Client work, gameplay systems, and things I have built over the years in Roblox Studio.',
      es: 'Trabajo con clientes, sistemas de gameplay y cosas que he construido durante años en Roblox Studio.',
    },
  },
];

// Page order on /game-dev: paid client work first, then case studies, then the
// lab (quick prototypes made to learn, shown small at the end).
export const gameDevTiers = [
  {
    id: 'paid',
    eyebrow: { en: 'Paid work', es: 'Trabajo pagado' },
    title: { en: 'Client Projects', es: 'Proyectos para clientes' },
    subtitle: {
      en: 'Real commissions, paid by clients.',
      es: 'Encargos reales, pagados por clientes.',
    },
  },
  {
    id: 'case-study',
    eyebrow: { en: 'Case studies', es: 'Casos de estudio' },
    title: { en: 'Own Projects', es: 'Proyectos propios' },
    subtitle: {
      en: 'Complete systems I built on my own, and experience built up in each engine.',
      es: 'Sistemas completos que construí por mi cuenta y experiencia acumulada en cada motor.',
    },
  },
  {
    id: 'lab',
    eyebrow: { en: 'Lab', es: 'Laboratorio' },
    title: { en: 'Lab', es: 'Laboratorio' },
    subtitle: {
      en: 'Quick prototypes built to learn, AI-assisted.',
      es: 'Prototipos rápidos hechos para aprender, con ayuda de IA.',
    },
  },
];

export const gameDevProjects = [
  {
    id: 'roblox-relic-parry-system',
    tier: 'paid',
    engineFamily: 'roblox',
    engine: 'Roblox Studio',
    language: 'Luau',
    tooling: 'Server-Authoritative Guard · Motor6D · First-Person Viewmodel',
    status: {
      en: 'Client Project · Completed',
      es: 'Proyecto de Cliente · Completado',
    },
    category: {
      en: 'Parry & Melee Defense',
      es: 'Sistema de Parry y Defensa Melee',
    },
    title: {
      en: 'Shield Parry & Guard Combat System — Roblox Studio',
      es: 'Sistema de Parry con Escudo y Defensa Melee — Roblox Studio',
    },
    subtitle: {
      en: 'Server-Authoritative 0.2s Parry Window, Directional Shield Arc, Stagger & First-Person Reaction Polish',
      es: 'Ventana de Parry de 0.2s en Servidor, Arco Frontal de Escudo, Stagger y Pulido en Primera Persona',
    },
    description: {
      en: 'Implemented the shield blocking and timed parry system for a Roblox first-person melee combat client project, along with combat feel polish around guard transitions and reactions. The server validates shield facing (~72° frontal arc), enforces anti-spam parry cooldowns (0.7s) and swing-commit rules so players cannot cancel mid-attack into an instant parry, mitigates 70% damage on held blocks, and rewards timed parries (0.2s window) with zero damage and a 0.85s attacker stagger replicated to third-person R15 poses and first-person camera kicks.',
      es: 'Implementación del sistema de bloqueo con escudo y parry por ventana de tiempo para un proyecto de cliente de combate melee en primera persona en Roblox, junto con pulido de transiciones de guardia y feedback de combate. El servidor valida la orientación del escudo (~72° frontales), aplica cooldown anti-spam de parry (0.7s) y bloqueo de cancelación durante el golpe, mitiga 70% del daño en bloqueo sostenido y recompensa el parry preciso (ventana de 0.2s) con 0 daño y 0.85s de stagger al atacante replicado a poses R15 y camera kicks en primera persona.',
    },
    scopeNote: {
      en: 'Scope: Primary focus on the shield guard, timed parry resolver, anti-spam cooldowns, stagger state, and general combat adjustments; animations and 3D weapon/shield assets belong to @v6pors (Roblox).',
      es: 'Alcance: Enfoque principal en el sistema de parry y bloqueo con escudo, cooldowns anti-spam, estado de stagger y ajustes en el sistema general de combate; las animaciones y assets 3D pertenecen a @v6pors (Roblox).',
    },
    repoUrl: 'https://github.com/PapLion/Roblox-Scripting-Work',
    docsUrl: 'https://github.com/PapLion/Roblox-Scripting-Work',
    stack: [
      'Roblox Studio',
      'Luau',
      'Server-Authoritative PvP',
      'First-Person Viewmodel',
      'R15 Procedural Poses',
      'Attribute Replication',
    ],
    verification: {
      en: [
        'E2E verified against sparring dummy using the same PvP strikePlayer() resolver',
        'Validated held Block (30% chip dmg) vs. 0.2s Perfect Parry (0 dmg + 0.85s stagger)',
        'Anti-spam 0.7s parry cooldown and frontal 72° facing cone enforced on server',
      ],
      es: [
        'Verificado E2E contra el sparring dummy usando el mismo resolver PvP strikePlayer()',
        'Validado Bloqueo sostenido (30% daño residual) vs. Parry perfecto de 0.2s (0 daño + 0.85s stagger)',
        'Cooldown anti-spam de 0.7s y cono frontal de 72° validados en servidor',
      ],
    },
    mainDemo: {
      src: '/videos/game-dev/relic-parry/relic_parry_e2e.mp4',
      poster: '/images/roblox/relic-parry/first-person-guard-hud.webp',
      duration: '0:11',
      format: '720p30',
      title: {
        en: 'End-to-End Block, Counter-Slash & Perfect Parry Showcase',
        es: 'Demostración E2E de Bloqueo, Contraataque y Parry Perfecto',
      },
      caption: {
        en: 'Live Roblox Studio playtest against the sparring dummy showing held shield blocking, sword counter-combos, and timed 0.2s Perfect Parries triggering attacker stagger, clash sparks, and camera reaction kicks.',
        es: 'Playtest real en Roblox Studio contra el sparring dummy mostrando bloqueo sostenido con escudo, contraataques con espada y Parries Perfectos de 0.2s que activan stagger en el atacante, chispas de choque y camera kicks.',
      },
    },
    screenshots: [
      {
        src: '/images/roblox/relic-parry/first-person-guard-hud.webp',
        alt: {
          en: 'First-person Relic Sword and Shield guard stance facing the sparring dummy with custom HUD',
          es: 'Postura de guardia en primera persona con espada y escudo frente al sparring dummy con HUD personalizado',
        },
        caption: {
          en: 'First-person viewmodel with raised wooden Relic Shield, Knight\'s Relic Sword, and vitals/hotbar HUD.',
          es: 'Viewmodel en primera persona con escudo elevado, espada Relic y HUD de vida, estamina y hotbar.',
        },
      },
      {
        src: '/images/roblox/relic-parry/parry-blade-clash.webp',
        alt: {
          en: 'Active sword-on-shield blade clash during live melee sparring in Roblox Studio',
          es: 'Choque de espada contra escudo durante combate melee en vivo en Roblox Studio',
        },
        caption: {
          en: 'Live sword-on-shield clash showing the server-validated frontal guard arc and third-person swing poses.',
          es: 'Choque en vivo de espada contra escudo mostrando el arco frontal validado en servidor y poses de ataque.',
        },
      },
    ],
    systems: [
      {
        title: {
          en: 'Server-Authoritative Parry Window & Anti-Spam Rules',
          es: 'Ventana de Parry en Servidor y Reglas Anti-Spam',
        },
        detail: {
          en: 'RelicMeleeCombat tracks per-character guard timestamps (parryFrom, parryOpen, lastRaise, busyUntil), allowing a 0.2s parry window only after the 0.7s cooldown and preventing swing-cancel parrying.',
          es: 'RelicMeleeCombat rastrea timestamps de guardia por personaje (parryFrom, parryOpen, lastRaise, busyUntil), habilitando la ventana de 0.2s solo tras el cooldown de 0.7s e impidiendo cancelar ataques para hacer parry.',
        },
      },
      {
        title: {
          en: 'Directional Shield Arc & Stagger Resolution',
          es: 'Arco Direccional del Escudo y Resolución de Stagger',
        },
        detail: {
          en: 'shieldFaces() enforces a ~72° frontal dot-product cone. Held blocks pass 30% chip damage with attacker rebound; timed parries negate 100% damage, drop the attacker\'s guard, and apply a 0.85s stun lock.',
          es: 'shieldFaces() valida un cono frontal de ~72° por producto punto. El bloqueo sostenido deja pasar 30% de daño con rebote; el parry preciso anula 100% del daño, baja la guardia del atacante y aplica 0.85s de stun.',
        },
      },
      {
        title: {
          en: 'First-Person Viewmodel & Reaction Camera Kicks',
          es: 'Viewmodel en Primera Persona y Camera Kicks de Reacción',
        },
        detail: {
          en: 'RelicCombat drives 60fps keyframed shield raises, blade trails, and distinct camera kick envelopes for Parry, Block, Parried, and Blocked states driven by server-replicated attributes.',
          es: 'RelicCombat controla animaciones a 60fps de escudo, trails de hoja y curvas diferenciadas de camera kick para los estados Parry, Block, Parried y Blocked disparados por atributos replicados.',
        },
      },
      {
        title: {
          en: 'Third-Person Procedural Poses & Sparring Parity',
          es: 'Poses Procedurales en Tercera Persona y Paridad de Pruebas',
        },
        detail: {
          en: 'RelicCombatAnimations blends R15 Motor6D/AnimationConstraint poses for swings, shield guard, block rebound, and parry stagger—shared identically between PvP players and the Tester sparring dummy.',
          es: 'RelicCombatAnimations mezcla poses R15 por Motor6D/AnimationConstraint para cortes, guardia, rebote y stagger por parry, compartidas de forma idéntica entre jugadores PvP y el sparring dummy Tester.',
        },
      },
    ],
    clipGroups: [],
    clips: [],
  },
  {
    id: 'roblox-drift-van-system',
    tier: 'paid',
    engineFamily: 'roblox',
    engine: 'Roblox Studio',
    language: 'Luau (--!strict)',
    tooling: 'Raycast Suspension · Motor6D · Client/Server',
    status: {
      en: 'Client Project · Completed',
      es: 'Proyecto de Cliente · Completado',
    },
    category: {
      en: 'Vehicle & Drift Physics',
      es: 'Física de Vehículos y Drift',
    },
    title: {
      en: 'Raycast Drift Vehicle System — Roblox Studio',
      es: 'Sistema de Vehículo y Drift por Raycast — Roblox Studio',
    },
    subtitle: {
      en: 'Custom Spring-Damper Suspension, 3-Tier Mini-Turbo Drift, Dynamic Camera & Telemetry HUD',
      es: 'Suspensión Spring-Damper por Raycast, Drift con Mini-Turbo de 3 Niveles, Cámara Dinámica y HUD',
    },
    description: {
      en: 'A custom arcade-drift vehicle system built from scratch in Roblox Studio and strict Luau for a client project, refactored into a clean, data-driven architecture. Replaces legacy Roblox seat physics with per-wheel raycast spring-damper suspension, dynamic lateral grip switching for controllable drifts, 3-tier mini-turbo boost charging, Motor6D wheel animation, replicated VFX/audio, and a custom telemetry HUD.',
      es: 'Sistema de conducción y derrape arcade construido desde cero en Roblox Studio y Luau estricto para un proyecto de cliente, refactorizado con arquitectura modular basada en datos. Reemplaza las físicas legacy de Roblox con suspensión spring-damper por raycast en cada rueda, control dinámico de agarre lateral para derrapes fluidos, carga de mini-turbo en 3 niveles, animación de ruedas por Motor6D, VFX/audio replicados y HUD de telemetría.',
    },
    scopeNote: {
      en: 'Scope: Modular vehicle controller, server network ownership & VFX replication, data-driven VehicleConfig for multi-vehicle support, and a dedicated test arena for physics verification.',
      es: 'Alcance: Controlador modular de vehículos, gestión de Network Ownership y replicación de VFX en servidor, VehicleConfig data-driven para múltiples vehículos y arena de pruebas dedicada.',
    },
    repoUrl: 'https://github.com/PapLion/Roblox-Scripting-Work',
    docsUrl: 'https://github.com/PapLion/Roblox-Scripting-Work',
    stack: [
      'Roblox Studio',
      'Luau (--!strict)',
      'Raycast Suspension',
      'VectorForce',
      'Motor6D',
      'Client / Server Replication',
    ],
    verification: {
      en: [
        'Verified in live Studio playtest with 0 Luau errors',
        'Per-wheel spring-damper suspension + Motor6D wheel animation',
        'Server-authoritative Network Ownership & throttled VFX sync',
      ],
      es: [
        'Verificado en playtest real de Studio con 0 errores de Luau',
        'Suspensión spring-damper por rueda + animación de ruedas Motor6D',
        'Network Ownership en servidor y sincronización optimizada de VFX',
      ],
    },
    mainDemo: {
      src: '/videos/game-dev/drift-van/drift_van_showcase.mp4',
      poster: '/images/roblox/drift-van/live-gameplay-hud.webp',
      duration: '0:15',
      format: '720p30',
      title: {
        en: 'Drift Physics, Mini-Turbo Boost & Telemetry HUD Showcase',
        es: 'Demostración de Física de Drift, Mini-Turbo y HUD de Telemetría',
      },
      caption: {
        en: 'Live Roblox Studio capture on the dedicated test track showing weighty van acceleration, handbrake drift initiation, tire smoke/sparks/skid trails, mini-turbo boost release, and dynamic chase camera.',
        es: 'Captura real en Roblox Studio en la pista de pruebas mostrando aceleración con peso natural, inicio de derrape con freno de mano, humo/chispas/marcas de llanta, liberación de mini-turbo y cámara dinámica.',
      },
    },
    screenshots: [
      {
        src: '/images/roblox/drift-van/drift-arena-overview.webp',
        alt: {
          en: 'Dedicated Roblox drift test arena overview with skidpad, suspension bumps, and jump ramp',
          es: 'Vista aérea de la arena de pruebas en Roblox con skidpad, topes de suspensión y rampa',
        },
        caption: {
          en: 'Dedicated test arena built for physics tuning: drift circuit, donut skidpad, suspension bump strip, and jump ramp.',
          es: 'Arena de pruebas dedicada para calibración física: circuito de drift, skidpad de donuts, franja de topes de suspensión y rampa.',
        },
      },
      {
        src: '/images/roblox/drift-van/live-gameplay-hud.webp',
        alt: {
          en: 'Live gameplay view of the Drift Van with custom speedometer, gear, RPM, and drift charge HUD',
          es: 'Vista de gameplay en vivo de la Drift Van con velocímetro, marcha, RPM y barra de carga de drift',
        },
        caption: {
          en: 'Live gameplay view featuring the custom telemetry HUD (KM/H, gear, RPM bar, and 3-tier drift charge indicator).',
          es: 'Vista de gameplay en vivo con el HUD de telemetría personalizado (KM/H, marcha, barra de RPM e indicador de carga de drift).',
        },
      },
    ],
    systems: [
      {
        title: {
          en: 'Per-Wheel Raycast Spring-Damper Suspension',
          es: 'Suspensión Spring-Damper por Raycast en cada Rueda',
        },
        detail: {
          en: 'Four independent downward raycasts drive per-wheel VectorForces with mass-normalized stiffness and damping, producing natural body roll, squat, and dive while syncing Motor6D wheel compression, steering, and spin.',
          es: 'Cuatro raycasts independientes alimentan un VectorForce por rueda con rigidez y amortiguación normalizadas por masa, logrando inclinación natural de carrocería y sincronizando compresión, giro y rotación en Motor6D.',
        },
      },
      {
        title: {
          en: 'Arcade Drift & 3-Tier Mini-Turbo Boost',
          es: 'Drift Arcade y Mini-Turbo de 3 Niveles',
        },
        detail: {
          en: 'Holding handbrake at speed dynamically lowers lateral tire grip and engages controlled yaw assist, charging through Mini-Turbo (cyan), Super-Turbo (orange), and Ultra-Drift (purple) tiers that release into a forward boost surge.',
          es: 'Mantener el freno de mano en velocidad reduce dinámicamente el agarre lateral y activa asistencia de yaw controlada, cargando niveles Mini-Turbo (cian), Super-Turbo (naranja) y Ultra-Drift (morado) con impulso al soltar.',
        },
      },
      {
        title: {
          en: 'Data-Driven Config & Client/Server Architecture',
          es: 'Configuración Data-Driven y Arquitectura Cliente/Servidor',
        },
        detail: {
          en: 'VehicleConfig centralizes suspension, speed, grip, and camera specs per VehicleId so additional vehicles plug in without code duplication; VehicleServer manages DriveSeat Network Ownership and relays VFX state.',
          es: 'VehicleConfig centraliza suspensión, velocidad, agarre y cámara por VehicleId para enchufar más vehículos sin duplicar código; VehicleServer gestiona el Network Ownership del asiento y replica el estado de VFX.',
        },
      },
      {
        title: {
          en: 'Dynamic Chase Camera, VFX, Audio & HUD',
          es: 'Cámara Dinámica, VFX, Audio y HUD de Telemetría',
        },
        detail: {
          en: 'Scriptable chase camera with drift lateral swing and speed/boost FOV, paired with tire smoke, tier-colored sparks, skid trails, exhaust boost flames, pitch-modulated audio, and a dark-glass telemetry HUD.',
          es: 'Cámara chase programada con desplazamiento lateral en derrape y FOV dinámico, combinada con humo, chispas por tier, marcas de derrape, llamas de escape, audio modulado por RPM y HUD oscuro de telemetría.',
        },
      },
    ],
    clipGroups: [],
    clips: [],
  },
  {
    id: 'action-rpg-combat-framework',
    tier: 'lab',
    engineFamily: 'unity',
    engine: 'Unity 6.6',
    language: 'C#',
    tooling: 'Blender 5.3 · URP · UI Toolkit',
    status: {
      en: 'Completed · Open Source',
      es: 'Completado · Código Abierto',
    },
    category: {
      en: 'Combat Framework',
      es: 'Framework de Combate',
    },
    title: {
      en: 'Action RPG Combat Framework — Unity 6.6',
      es: 'Framework de Combate Action RPG — Unity 6.6',
    },
    subtitle: {
      en: 'Modular Single-Player Third-Person Combat, Abilities, AI & Boss Architecture',
      es: 'Arquitectura Modular Third-Person de Combate, Habilidades, IA y Jefe (Single-Player)',
    },
    description: {
      en: 'A commission-grade third-person Action RPG combat framework built in Unity 6.6 and C# with strict layered assemblies (Core, Gameplay, Presentation, Editor). Features 1H sword-and-shield and 2H heavy weapon combat, timed parrying, blocking, dodging, 4 data-driven abilities, status effects, aggressive/defensive enemy AI, a two-phase boss encounter, weighted loot drops, 4 Blender-rigged armored characters, 25 combat animations, event-driven URP VFX, and 31 layered combat SFX.',
      es: 'Un framework modular de combate Action RPG en tercera persona construido en Unity 6.6 y C# con separación estricta por ensamblados (Core, Gameplay, Presentation, Editor). Incluye combate 1H con escudo y armas pesadas 2H, parry por ventana de tiempo, bloqueo, esquive, 4 habilidades basadas en datos, estados alterados, IA enemiga agresiva/defensiva, jefe de dos fases, botín ponderado, 4 personajes riggeados en Blender, 25 animaciones de combate, VFX por eventos en URP y 31 SFX por capas.',
    },
    scopeNote: {
      en: 'Scope: Single-player third-person combat systems framework (no networking/MMO). C# owns all combat timing and hit authority while Animator/VFX/SFX react purely to events.',
      es: 'Alcance: Framework de sistemas de combate single-player en tercera persona (sin multijugador). C# mantiene la autoridad de tiempos e impactos mientras Animator, VFX y SFX reaccionan por eventos.',
    },
    repoUrl:
      'https://github.com/PapLion/Unity-Scripting-Work/tree/main/Unity-Systems-Lab/01-Action-RPG-Combat',
    docsUrl:
      'https://github.com/PapLion/Unity-Scripting-Work/blob/main/Unity-Systems-Lab/01-Action-RPG-Combat/Docs/ARCHITECTURE.md',
    stack: [
      'Unity 6.6',
      'C# (.asmdef)',
      'URP + Post-FX',
      'UI Toolkit',
      'Blender 5.3',
      'NUnit EditMode/PlayMode',
    ],
    verification: {
      en: [
        '20 / 20 EditMode + 3 / 3 PlayMode integration tests passing',
        'Verified Windows x64 Standalone build (ExitCode 0)',
        '4 rigged characters, 6 weapons/shields, 25 clips & 31 SFX',
      ],
      es: [
        '20 / 20 pruebas EditMode + 3 / 3 pruebas PlayMode aprobadas',
        'Build Standalone Windows x64 verificado (ExitCode 0)',
        '4 personajes riggeados, 6 armas/escudos, 25 animaciones y 31 SFX',
      ],
    },
    mainDemo: {
      src: '/videos/game-dev/unity/CombatFramework_MainShowcase.mp4',
      poster: '/images/game-dev/unity/CombatFramework_MainShowcase-poster.webp',
      duration: '0:25',
      format: '720p30',
      title: {
        en: 'Full Combat Laboratory Showcase',
        es: 'Demostración Completa del Laboratorio de Combate',
      },
      caption: {
        en: 'Live Unity 6.6 URP gameplay capture covering 1H/2H combos, Ember Edge & Arc Cleave, parry stagger, Venom Marauder & Iron Sentinel AI, 2H Greatsword swap, and the two-phase Iron Warden boss fight.',
        es: 'Captura real en Unity 6.6 URP mostrando combos 1H/2H, Ember Edge y Arc Cleave, parry con stagger, IA de Venom Marauder e Iron Sentinel, cambio a espadón 2H y combate contra el jefe Iron Warden de dos fases.',
      },
    },
    systems: [
      {
        title: {
          en: 'Authoritative Melee, Defense & Weapon Styles',
          es: 'Combate Cuerpo a Cuerpo, Defensa y Estilos de Arma',
        },
        detail: {
          en: '3-step light combos with 0.35s input buffering, heavy strikes, zero-alloc OverlapSphere hit detection, shield blocking with guard-break stagger, timed parrying, directional dodge i-frames, and 1H ↔ 2H loadout rules.',
          es: 'Combos ligeros de 3 golpes con input buffering de 0.35s, ataques pesados, detección sin asignaciones (OverlapSphereNonAlloc), bloqueo con ruptura de guardia, parry con stagger, esquive con i-frames y reglas 1H ↔ 2H.',
        },
      },
      {
        title: {
          en: 'Data-Driven Abilities & Status Effects',
          es: 'Habilidades Basadas en Datos y Estados Alterados',
        },
        detail: {
          en: 'ScriptableObject abilities composed from IAbilityEffect specs (Arc Cleave, Ember Edge, Tactical Lunge, Battle Focus) integrated with stacking/refreshing Poison, Burning, weapon imbue, and stat buff status controllers.',
          es: 'Habilidades en ScriptableObjects compuestas con IAbilityEffect (Arc Cleave, Ember Edge, Tactical Lunge, Battle Focus) integradas con Veneno acumulable, Quemadura, imbuición de arma y buffs con limpieza automática.',
        },
      },
      {
        title: {
          en: 'Enemy Archetypes, Two-Phase Boss & Weighted Loot',
          es: 'Arquetipos de IA, Jefe de Dos Fases y Botín Ponderado',
        },
        detail: {
          en: 'Aggressive Venom Marauder and Defensive Iron Sentinel share CombatCharacterRoot with the player; Iron Warden transitions to Phase 2 at 55% HP with crimson unblockable telegraph rings and drops the guaranteed Warden Greataxe.',
          es: 'Venom Marauder agresivo e Iron Sentinel defensivo comparten CombatCharacterRoot con el jugador; Iron Warden entra en Fase 2 al 55% de vida con anillos rojos imbloqueables y suelta el Warden Greataxe garantizado.',
        },
      },
      {
        title: {
          en: 'Blender 5.3 Rig Pipeline, Event VFX/SFX & UI Toolkit',
          es: 'Pipeline Blender 5.3, VFX/SFX por Eventos y UI Toolkit',
        },
        detail: {
          en: '46-bone humanoid rigs with MainHandSocket/OffHandSocket, 25 baked FBX clips bound via CombatAnimationBridge, additive URP trails/particles, 31 spatialized WAV SFX, spring-arm collision camera, and live UI Toolkit HUD.',
          es: 'Rigs humanoides de 46 huesos con MainHandSocket/OffHandSocket, 25 clips FBX enlazados por CombatAnimationBridge, trails/partículas aditivas en URP, 31 SFX espacializados, cámara con colisión y HUD en UI Toolkit.',
        },
      },
    ],
    clipGroups: [
      { id: 'all', label: { en: 'All Clips', es: 'Todos' } },
      { id: 'combat', label: { en: 'Melee & Defense', es: 'Combate y Defensa' } },
      { id: 'abilities', label: { en: 'Abilities & AI', es: 'Habilidades e IA' } },
      { id: 'boss-loot', label: { en: 'Boss & Loot', es: 'Jefe y Botín' } },
    ],
    clips: [
      {
        id: 'unity-melee-defense',
        group: 'combat',
        src: '/videos/game-dev/unity/Clip01_MeleeAndDefense.mp4',
        poster: '/images/game-dev/unity/Clip01_MeleeAndDefense-poster.webp',
        title: {
          en: '1H Combo, Block, Timed Parry & Dodge',
          es: 'Combo 1H, Bloqueo, Parry y Esquive',
        },
        caption: {
          en: '3-step sword combo, blue shield block sparks, golden timed parry staggering the Marauder, heavy punish, and dodge roll.',
          es: 'Combo de 3 golpes, chispas azules de bloqueo, parry dorado que aturde al Marauder, castigo pesado y esquive.',
        },
      },
      {
        id: 'unity-abilities-status',
        group: 'abilities',
        src: '/videos/game-dev/unity/Clip02_AbilitiesAndStatus.mp4',
        poster: '/images/game-dev/unity/Clip02_AbilitiesAndStatus-poster.webp',
        title: {
          en: '4 Abilities & Burning Status Loop',
          es: '4 Habilidades y Estado Quemadura',
        },
        caption: {
          en: 'Ember Edge weapon ignition, Tactical Lunge gap-closer, Arc Cleave inflicting Burning DoT, and Battle Focus buff aura.',
          es: 'Ignición de arma con Ember Edge, desplazamiento Tactical Lunge, Arc Cleave aplicando Quemadura y aura Battle Focus.',
        },
      },
      {
        id: 'unity-enemy-ai',
        group: 'abilities',
        src: '/videos/game-dev/unity/Clip03_EnemyAI.mp4',
        poster: '/images/game-dev/unity/Clip03_EnemyAI-poster.webp',
        title: {
          en: 'Aggressive & Defensive Enemy AI',
          es: 'IA Enemiga Agresiva y Defensiva',
        },
        caption: {
          en: 'Venom Marauder poison pressure alongside Iron Sentinel raising its upright Tower Shield for guard-break exchanges.',
          es: 'Presión venenosa de Venom Marauder junto a Iron Sentinel defendiendo con su escudo torre para intercambios de ruptura.',
        },
      },
      {
        id: 'unity-boss-encounter',
        group: 'boss-loot',
        src: '/videos/game-dev/unity/Clip04_BossEncounter.mp4',
        poster: '/images/game-dev/unity/Clip04_BossEncounter-poster.webp',
        title: {
          en: 'Two-Phase Iron Warden Boss Fight',
          es: 'Jefe Iron Warden de Dos Fases',
        },
        caption: {
          en: 'Phase 1 duel, 55% HP Phase 2 Enraged roar & flame aura, crimson unblockable Cataclysm Slam telegraph dodge, and boss defeat.',
          es: 'Duelo de Fase 1, rugido y aura ígnea de Fase 2 al 55% de vida, esquive del Cataclysm Slam imbloqueable y derrota del jefe.',
        },
      },
      {
        id: 'unity-loot-equipment',
        group: 'boss-loot',
        src: '/videos/game-dev/unity/Clip05_LootAndEquipment.mp4',
        poster: '/images/game-dev/unity/Clip05_LootAndEquipment-poster.webp',
        title: {
          en: 'Loot Beacons, Stats & 1H ↔ 2H Swaps',
          es: 'Botín, Estadísticas y Cambio 1H ↔ 2H',
        },
        caption: {
          en: 'Collecting world relic beacons, inspecting live stat recalculation in the Equipment panel, and swapping Iron Sword, Greatsword, and Warden Greataxe.',
          es: 'Recolección de reliquias en mundo, recálculo en vivo en el panel de Equipo y cambio entre Iron Sword, Greatsword y Warden Greataxe.',
        },
      },
    ],
  },
  {
    id: 'advanced-fps-framework',
    tier: 'case-study',
    engineFamily: 'godot',
    engine: 'Godot 4.7.2',
    language: 'Typed GDScript',
    tooling: 'Blender 5.3 · Forward+',
    status: {
      en: 'Completed · Open Source',
      es: 'Completado · Código Abierto',
    },
    category: {
      en: 'Gameplay Framework',
      es: 'Framework de Gameplay',
    },
    title: {
      en: 'Advanced FPS Framework — Godot 4',
      es: 'Framework FPS Avanzado — Godot 4',
    },
    subtitle: {
      en: 'Modular Single-Player First-Person Shooter Architecture',
      es: 'Arquitectura Modular de Shooter en Primera Persona (Single-Player)',
    },
    description: {
      en: 'A modular first-person shooter framework featuring configurable weapons, recoil, aiming, reloading, damage handling, tactical movement, material penetration, and integrated visual feedback. Built in typed GDScript with custom Blender-rigged viewmodels and demonstrated through a playable training environment.',
      es: 'Un framework modular de shooter en primera persona con armas configurables, retroceso, apuntado, recarga, gestión de daño, movimiento táctico, penetración de materiales y retroalimentación visual integrada. Construido en GDScript tipado con viewmodels riggeados en Blender y demostrado en un campo de entrenamiento jugable.',
    },
    scopeNote: {
      en: 'Scope: Single-player gameplay systems framework (no multiplayer/netcode). Built to demonstrate drop-in commission-grade architecture.',
      es: 'Alcance: Framework de sistemas gameplay single-player (sin multijugador/netcode). Diseñado para demostrar arquitectura modular lista para integrar.',
    },
    repoUrl:
      'https://github.com/PapLion/Godot-Scripting-Work/tree/main/Godot-Systems-Lab/01-Advanced-FPS',
    docsUrl:
      'https://github.com/PapLion/Godot-Scripting-Work/blob/main/Godot-Systems-Lab/01-Advanced-FPS/docs/ARCHITECTURE.md',
    stack: [
      'Godot 4.7.2',
      'Typed GDScript',
      'Blender 5.3',
      'GPUParticles3D',
      'Procedural Audio',
    ],
    verification: {
      en: [
        '106 / 106 automated headless test assertions passing',
        '27 / 27 GDScript files validated with 0 errors',
        '3 rigged weapons (AK-47, SPAS-12, AWP) + 4 modular attachments',
      ],
      es: [
        '106 / 106 aserciones de pruebas headless automatizadas aprobadas',
        '27 / 27 archivos GDScript validados con 0 errores',
        '3 armas riggeadas (AK-47, SPAS-12, AWP) + 4 accesorios modulares',
      ],
    },
    mainDemo: {
      src: '/videos/game-dev/fps/fps_framework_main_demo.mp4',
      poster: '/images/game-dev/fps/fps_framework_main_demo-poster.webp',
      duration: '0:38',
      title: {
        en: 'Full Training Range Showcase',
        es: 'Demostración Completa en Campo de Entrenamiento',
      },
      caption: {
        en: 'Live Godot 4.7.2 gameplay capture covering AK-47, SPAS-12, AWP, tactical leaning, shoulder switching, surface penetration, and combat VFX.',
        es: 'Captura real en Godot 4.7.2 mostrando AK-47, SPAS-12, AWP, inclinación táctica, cambio de hombro, penetración de superficies y VFX de combate.',
      },
    },
    systems: [
      {
        title: {
          en: 'Data-Driven Weapons & Attachments',
          es: 'Armas y Accesorios Basados en Datos',
        },
        detail: {
          en: 'WeaponData resources compose live EffectiveWeaponStats across 4 attachment slots (Optic, Muzzle, Extended Mag, Laser) with safe ammo conservation and bone-skinned Blender meshes.',
          es: 'Recursos WeaponData componen estadísticas en vivo mediante EffectiveWeaponStats en 4 ranuras (Óptica, Boca, Cargador Extendido, Láser) con conservación exacta de munición y mallas ligadas a huesos.',
        },
      },
      {
        title: {
          en: 'Orthogonal State Machine & Reloads',
          es: 'Máquina de Estados Ortogonal y Recargas',
        },
        detail: {
          en: 'Independent ActionState (including CYCLING_BOLT), AimState, and SprintState eliminate conflicting flags across tactical/empty magazine reloads, interruptible shotgun shell loading, and weapon switching.',
          es: 'ActionState (incluyendo CYCLING_BOLT), AimState y SprintState independientes evitan banderas contradictorias en recargas tácticas/vacías, carga cartucho a cartucho interrumpible y cambio de arma.',
        },
      },
      {
        title: {
          en: 'Hitscan Ballistics & Surface Penetration',
          es: 'Balística Hitscan y Penetración de Superficies',
        },
        detail: {
          en: 'BallisticSolver evaluates distance falloff, multi-pellet spread, thickness probing, material resistance budgets, and entry/exit impacts across wood, glass, concrete, and metal.',
          es: 'BallisticSolver evalúa caída por distancia, dispersión multi-perdigón, grosor de obstáculos, presupuesto de resistencia por material y puntos de entrada/salida en madera, vidrio, concreto y metal.',
        },
      },
      {
        title: {
          en: 'Tactical Mechanics & Combat VFX',
          es: 'Mecánicas Tácticas y VFX de Combate',
        },
        detail: {
          en: 'AK-47 SAFE/SEMI/AUTO selector (animated selector bone), Right/Left shoulder switching, collision-aware Q/E leaning, decoupled Hitbox/Health armor damage, and bounded GPUParticles3D ImpactFXManager.',
          es: 'Selector SAFE/SEMI/AUTO en AK-47 (hueso animado), cambio de hombro derecho/izquierdo, inclinación Q/E con detección de colisión, daño por hitboxes/armadura y ImpactFXManager con GPUParticles3D acotado.',
        },
      },
    ],
    clips: [
      {
        id: 'ak47-recoil-reload',
        group: 'gunplay',
        src: '/videos/game-dev/fps/clip_01_ak47_recoil_reload.mp4',
        poster: '/images/game-dev/fps/clip_01_ak47_recoil_reload-poster.webp',
        title: {
          en: 'AK-47 Recoil & Reload',
          es: 'AK-47 Retroceso y Recarga',
        },
        caption: {
          en: 'Camera recoil recovery, ADS crossfade, and synchronized first-person magazine reload.',
          es: 'Recuperación de retroceso, transición ADS y recarga sincronizada en primera persona.',
        },
      },
      {
        id: 'spas12-shell-reload',
        group: 'gunplay',
        src: '/videos/game-dev/fps/clip_02_spas12_shell_reload.mp4',
        poster: '/images/game-dev/fps/clip_02_spas12_shell_reload-poster.webp',
        title: {
          en: 'SPAS-12 Shell Reload & Interrupt',
          es: 'SPAS-12 Carga por Cartucho e Interrupción',
        },
        caption: {
          en: 'Incremental 12ga shell insertion with immediate fire-interrupt support.',
          es: 'Inserción incremental de cartuchos 12ga con interrupción inmediata al disparar.',
        },
      },
      {
        id: 'awp-bolt-scope',
        group: 'gunplay',
        src: '/videos/game-dev/fps/clip_03_awp_bolt_scope.mp4',
        poster: '/images/game-dev/fps/clip_03_awp_bolt_scope-poster.webp',
        title: {
          en: 'AWP Bolt-Action & Mil-Dot Scope',
          es: 'AWP Cerrojo y Mira Mil-Dot',
        },
        caption: {
          en: 'CYCLING_BOLT state lock, mid-pull shell ejection, and variable-FOV scope overlay.',
          es: 'Bloqueo de estado CYCLING_BOLT, eyección sincronizada y mira táctica con FOV variable.',
        },
      },
      {
        id: 'switching-ads-attachments',
        group: 'gunplay',
        src: '/videos/game-dev/fps/clip_04_switching_ads_attachments.mp4',
        poster: '/images/game-dev/fps/clip_04_switching_ads_attachments-poster.webp',
        title: {
          en: 'Weapon Switch & Attachments',
          es: 'Cambio de Arma y Accesorios',
        },
        caption: {
          en: 'Live toggling of bone-skinned optic, compensator, extended mag, and laser.',
          es: 'Activación en vivo de óptica, compensador, cargador extendido y láser.',
        },
      },
      {
        id: 'ak47-fire-selector',
        group: 'tactical',
        src: '/videos/game-dev/fps/clip_05_ak47_fire_selector.mp4',
        poster: '/images/game-dev/fps/clip_05_ak47_fire_selector-poster.webp',
        title: {
          en: 'Fire-Mode Selector (B)',
          es: 'Selector de Tiro (B)',
        },
        caption: {
          en: 'Cycles SAFE / SEMI / AUTO with animated receiver selector lever and persistent mode.',
          es: 'Alterna SAFE / SEMI / AUTO con palanca animada y persistencia por instancia.',
        },
      },
      {
        id: 'shoulder-switching',
        group: 'tactical',
        src: '/videos/game-dev/fps/clip_06_shoulder_switching.mp4',
        poster: '/images/game-dev/fps/clip_06_shoulder_switching-poster.webp',
        title: {
          en: 'Shoulder Switching (V)',
          es: 'Cambio de Hombro (V)',
        },
        caption: {
          en: 'Smooth Right/Left viewmodel presentation without negative-scale normal artifacts.',
          es: 'Cambio suave entre hombro derecho e izquierdo sin invertir normales.',
        },
      },
      {
        id: 'tactical-lean-peek',
        group: 'tactical',
        src: '/videos/game-dev/fps/clip_07_tactical_lean_peek.mp4',
        poster: '/images/game-dev/fps/clip_07_tactical_lean_peek-poster.webp',
        title: {
          en: 'Collision-Aware Leaning (Q/E)',
          es: 'Inclinación con Colisión (Q/E)',
        },
        caption: {
          en: 'Corner peeking with lateral wall-probe clamping to prevent camera clipping.',
          es: 'Asomo en esquinas con detección lateral para evitar que la cámara atraviese muros.',
        },
      },
      {
        id: 'surface-penetration',
        group: 'ballistics',
        src: '/videos/game-dev/fps/clip_08_surface_penetration.mp4',
        poster: '/images/game-dev/fps/clip_08_surface_penetration-poster.webp',
        title: {
          en: 'Multi-Surface Penetration',
          es: 'Penetración de Superficies',
        },
        caption: {
          en: 'Wood and glass penetration with damage retention vs. concrete and heavy metal stops.',
          es: 'Penetración en madera y vidrio con retención de daño frente a bloqueo en concreto y metal.',
        },
      },
      {
        id: 'combat-vfx-surfaces',
        group: 'ballistics',
        src: '/videos/game-dev/fps/clip_09_combat_vfx_surfaces.mp4',
        poster: '/images/game-dev/fps/clip_09_combat_vfx_surfaces-poster.webp',
        title: {
          en: 'Surface Impact VFX',
          es: 'VFX de Impacto por Superficie',
        },
        caption: {
          en: 'Material-specific sparks, dust, wood splinters, glass shards, and muzzle flash.',
          es: 'Chispas metálicas, polvo, astillas, vidrio y fogonazo dependientes del material.',
        },
      },
    ],
  },
  {
    id: 'shadow-step-stealth-prototype',
    tier: 'paid',
    engineFamily: 'godot',
    engine: 'Godot 4.7.2',
    language: 'Typed GDScript',
    tooling: 'Forward+ · NavigationAgent3D · Shaders',
    status: {
      en: 'Client Work · Paid',
      es: 'Trabajo para Cliente · Pagado',
    },
    category: {
      en: 'Stealth Prototype',
      es: 'Prototipo de Sigilo',
    },
    title: {
      en: 'Shadow Step — 3D Stealth Prototype (Godot 4)',
      es: 'Shadow Step — Prototipo de Sigilo 3D (Godot 4)',
    },
    subtitle: {
      en: 'Paid Rapid Prototype: Patrol AI, Vision Cones, Bush Hiding & Full Game Loop',
      es: 'Prototipo Rápido Pagado: IA de Patrulla, Conos de Visión, Escondites y Loop Completo',
    },
    description: {
      en: 'A playable third-person stealth prototype commissioned by a client as a rapid build. Sentries patrol on navigation meshes, spot the player with vision cones and line-of-sight raycasts, and escalate from patrolling to suspicious, alerted, and chasing before searching the last known position. The player can jump into bushes to hide, get caught and restart, or reach the extraction gate to finish the level, with two maps, two playable characters, and a main menu.',
      es: 'Un prototipo jugable de sigilo en tercera persona encargado por un cliente como trabajo rápido. Los guardias patrullan sobre navmesh, detectan al jugador con conos de visión y raycasts de línea de vista, y pasan de patrulla a sospecha, alerta y persecución antes de buscar en la última posición conocida. El jugador puede saltar dentro de arbustos para esconderse, ser atrapado y reiniciar, o llegar a la salida para completar el nivel, con dos mapas, dos personajes jugables y menú principal.',
    },
    scopeNote: {
      en: 'Scope: Paid client work. I built the initial blockout and all of the gameplay code; models, sounds, and other assets are AI-generated placeholder mockups, not part of my delivery.',
      es: 'Alcance: Trabajo pagado para un cliente. Hice la maqueta inicial y todo el código de gameplay; los modelos, sonidos y demás assets son mockups generados con IA como placeholder, no forman parte de mi entrega.',
    },
    repoUrl:
      'https://github.com/PapLion/Godot-Scripting-Work/tree/main/Godot-Systems-Lab/02-Stealth-Prototype',
    docsUrl:
      'https://github.com/PapLion/Godot-Scripting-Work/blob/main/Godot-Systems-Lab/02-Stealth-Prototype/README.md',
    stack: [
      'Godot 4.7.2',
      'Typed GDScript',
      'NavigationAgent3D',
      'Godot Shaders',
      'Headless QA Tests',
    ],
    verification: {
      en: [
        'Headless QA suite: 70 passed, 0 failed',
        'Full loop playable: menu, two maps, caught & restart, extraction',
        'Showcase clips recorded from the running project',
      ],
      es: [
        'Suite QA headless: 70 aprobadas, 0 fallidas',
        'Loop completo jugable: menú, dos mapas, captura y reinicio, extracción',
        'Clips del showcase grabados desde el proyecto en ejecución',
      ],
    },
    mainDemo: {
      src: '/videos/game-dev/godot-stealth/05_client_highlights.mp4',
      poster: '/images/game-dev/godot-stealth/05_client_highlights-poster.webp',
      duration: '0:48',
      format: '720p30',
      title: {
        en: 'Client Highlights Montage',
        es: 'Resumen de Highlights para el Cliente',
      },
      caption: {
        en: 'Highlight montage of the running Godot 4.7.2 prototype: movement, guard AI states, bush hiding, getting caught, and extraction.',
        es: 'Montaje de highlights del prototipo en Godot 4.7.2 en ejecución: movimiento, estados de la IA del guardia, escondite en arbustos, captura y extracción.',
      },
    },
    systems: [
      {
        title: {
          en: 'Player Controller & Third-Person Camera',
          es: 'Controlador del Jugador y Cámara en Tercera Persona',
        },
        detail: {
          en: 'CharacterBody3D controller with camera-relative movement, sprint, jump, and an orbiting third-person camera with pitch limits, shared by both playable characters.',
          es: 'Controlador CharacterBody3D con movimiento relativo a la cámara, sprint, salto y cámara orbital en tercera persona con límites de inclinación, compartido por los dos personajes.',
        },
      },
      {
        title: {
          en: '4-State Patrol AI & Vision Cones',
          es: 'IA de Patrulla de 4 Estados y Conos de Visión',
        },
        detail: {
          en: 'PATROLLING → SUSPICIOUS → ALERTED → CHASING using NavigationAgent3D on runtime-baked navmeshes, raycast line of sight blocked by walls, last-known-position search, and a wall-clipped vision cone shader.',
          es: 'PATROLLING → SUSPICIOUS → ALERTED → CHASING con NavigationAgent3D sobre navmeshes horneados en ejecución, línea de vista por raycast bloqueada por muros, búsqueda en la última posición y shader de cono de visión recortado por paredes.',
        },
      },
      {
        title: {
          en: 'Bush Hiding',
          es: 'Escondite en Arbustos',
        },
        detail: {
          en: 'The player has to jump into a bush Area3D to hide; walking next to or through one never auto-hides, and hidden players are ignored by searching guards.',
          es: 'El jugador tiene que saltar dentro del Area3D de un arbusto para esconderse; caminar al lado o a través nunca lo esconde, y los guardias que buscan no lo ven mientras está oculto.',
        },
      },
      {
        title: {
          en: 'Game Loop, Menu & HUD',
          es: 'Loop de Juego, Menú y HUD',
        },
        detail: {
          en: 'Main menu with character and map selection, caught screen with auto-restart that keeps the selection, extraction gate with Level Complete, stealth HUD, and an F3 diagnostics overlay.',
          es: 'Menú principal con selección de personaje y mapa, pantalla de captura con reinicio automático que conserva la selección, salida con Level Complete, HUD de sigilo y overlay de diagnóstico con F3.',
        },
      },
    ],
    clipGroups: [
      { id: 'all', label: { en: 'All Clips', es: 'Todos' } },
      { id: 'player', label: { en: 'Movement & Hiding', es: 'Movimiento y Escondite' } },
      { id: 'ai-loop', label: { en: 'Guard AI & Game Loop', es: 'IA y Loop de Juego' } },
    ],
    clips: [
      {
        id: 'shadow-step-player-movement',
        group: 'player',
        src: '/videos/game-dev/godot-stealth/01_player_movement.mp4',
        poster: '/images/game-dev/godot-stealth/01_player_movement-poster.webp',
        title: {
          en: 'Player Movement & Camera',
          es: 'Movimiento del Jugador y Cámara',
        },
        caption: {
          en: 'Walking, sprinting, jumping, and orbiting the camera around the courtyard map.',
          es: 'Caminar, correr, saltar y orbitar la cámara por el mapa del patio.',
        },
      },
      {
        id: 'shadow-step-npc-ai',
        group: 'ai-loop',
        src: '/videos/game-dev/godot-stealth/02_npc_ai_states.mp4',
        poster: '/images/game-dev/godot-stealth/02_npc_ai_states-poster.webp',
        title: {
          en: 'Guard AI States',
          es: 'Estados de la IA del Guardia',
        },
        caption: {
          en: 'A sentry patrols, becomes suspicious, alerts, chases, searches the last known position behind cover, and returns to patrol.',
          es: 'Un guardia patrulla, sospecha, se alerta, persigue, busca en la última posición conocida detrás de cobertura y vuelve a patrullar.',
        },
      },
      {
        id: 'shadow-step-bush-hiding',
        group: 'player',
        src: '/videos/game-dev/godot-stealth/03_stealth_bush_hiding.mp4',
        poster: '/images/game-dev/godot-stealth/03_stealth_bush_hiding-poster.webp',
        title: {
          en: 'Jump-In Bush Hiding',
          es: 'Escondite Saltando al Arbusto',
        },
        caption: {
          en: 'Standing next to a bush without auto-hiding, jumping in, letting a searching sentry pass by, and leaping back out.',
          es: 'Quedarse junto a un arbusto sin esconderse solo, saltar dentro, dejar pasar a un guardia que busca y salir de un salto.',
        },
      },
      {
        id: 'shadow-step-full-loop',
        group: 'ai-loop',
        src: '/videos/game-dev/godot-stealth/04_complete_gameplay_and_caught.mp4',
        poster: '/images/game-dev/godot-stealth/04_complete_gameplay_and_caught-poster.webp',
        title: {
          en: 'Full Loop: Caught, Hide & Extract',
          es: 'Loop Completo: Captura, Escondite y Salida',
        },
        caption: {
          en: 'Menu selection, getting caught and restarting, hiding in a garden bush, and escaping through the extraction gate to Level Complete.',
          es: 'Selección en el menú, ser atrapado y reiniciar, esconderse en un arbusto del jardín y escapar por la salida hasta Level Complete.',
        },
      },
    ],
  },
  {
    id: 'tactical-stealth-ai',
    tier: 'case-study',
    engineFamily: 'unreal',
    engine: 'Unreal Engine 5.8.4',
    language: 'C++',
    tooling: 'AI Perception · Lumen · Automation Tests',
    status: {
      en: 'Completed · Open Source',
      es: 'Completado · Código Abierto',
    },
    category: {
      en: 'Stealth & AI Systems',
      es: 'Sistemas de Sigilo e IA',
    },
    title: {
      en: 'Tactical Stealth & Systemic AI — Unreal Engine 5',
      es: 'Sigilo Táctico e IA Sistémica — Unreal Engine 5',
    },
    subtitle: {
      en: 'C++ Light Exposure, Noise Propagation & Guard Suspicion Systems',
      es: 'Sistemas en C++ de Exposición a la Luz, Ruido y Sospecha del Guardia',
    },
    description: {
      en: 'A compact stealth systems demo built in Unreal Engine 5.8.4 and C++. The player\'s visibility is computed in real time from the lights that actually reach them, footsteps emit noise scaled by stance, and a patrolling guard uses AI Perception (sight + hearing) to raise a graduated suspicion meter, investigate sounds, and reset the player on full detection. A wall switch turns the overhead lights off and changes visibility live.',
      es: 'Una demo compacta de sistemas de sigilo construida en Unreal Engine 5.8.4 y C++. La visibilidad del jugador se calcula en tiempo real según las luces que realmente lo alcanzan, los pasos generan ruido según la postura, y un guardia en patrulla usa AI Perception (vista + oído) para subir un medidor de sospecha graduado, investigar ruidos y reiniciar al jugador cuando lo detecta. Un interruptor de pared apaga las luces cenitales y cambia la visibilidad en vivo.',
    },
    scopeNote: {
      en: 'Scope: Systems-focused technical demo in a blockout room (no character art, animation, or audio pass). The always-on HUD and colored vision cone are debug overlays to make the logic visible.',
      es: 'Alcance: Demo técnica centrada en sistemas, en una sala de blockout (sin arte de personajes, animaciones ni pase de audio). El HUD y el cono de visión coloreado son overlays de depuración para que la lógica se vea.',
    },
    repoUrl:
      'https://github.com/PapLion/Unreal-Scripting-Work/tree/main/01-Tactical-Stealth',
    docsUrl:
      'https://github.com/PapLion/Unreal-Scripting-Work/blob/main/README.md',
    stack: [
      'Unreal Engine 5.8.4',
      'C++',
      'AI Perception',
      'Lumen',
      'Unreal Automation Tests',
      'Python Editor Scripting',
    ],
    verification: {
      en: [
        '2 / 2 Unreal Automation Tests passing (visibility & suspicion thresholds)',
        'C++ editor build compiles with 0 errors',
        'Showcase map generated by a Python editor script; clips recorded by a scripted demo mode',
      ],
      es: [
        '2 / 2 Unreal Automation Tests aprobados (visibilidad y umbrales de sospecha)',
        'Build C++ del editor compila con 0 errores',
        'Mapa del showcase generado con un script Python del editor; clips grabados con un modo demo programado',
      ],
    },
    mainDemo: {
      src: '/videos/game-dev/unreal/TacticalStealth_MainShowcase.mp4',
      poster: '/images/game-dev/unreal/TacticalStealth_MainShowcase-poster.webp',
      duration: '0:25',
      format: '720p30',
      title: {
        en: 'Full Stealth Systems Showcase',
        es: 'Demostración Completa de Sistemas de Sigilo',
      },
      caption: {
        en: 'Standalone Unreal Engine 5.8 capture: shadow-to-light exposure, light switch toggle, sprint vs. crouch noise rings, guard investigation, and detection reset.',
        es: 'Captura standalone en Unreal Engine 5.8: exposición de sombra a luz, interruptor de luces, anillos de ruido al correr vs. agacharse, investigación del guardia y reinicio al ser detectado.',
      },
    },
    systems: [
      {
        title: {
          en: 'Light & Shadow Visibility',
          es: 'Visibilidad por Luz y Sombra',
        },
        detail: {
          en: 'UStealthVisibilitySubsystem computes a 0–1 exposure score from active Spot, Point, and Directional lights using occlusion traces, distance and cone attenuation, and a crouch multiplier.',
          es: 'UStealthVisibilitySubsystem calcula una exposición de 0 a 1 a partir de luces Spot, Point y Directional activas, con trazas de oclusión, atenuación por distancia y cono, y multiplicador por agachado.',
        },
      },
      {
        title: {
          en: 'Stance-Scaled Noise Propagation',
          es: 'Ruido de Pasos según Postura',
        },
        detail: {
          en: 'Footsteps report UAISense_Hearing events whose loudness, radius, and step interval change with crouch, walk, and sprint, drawn as expanding noise rings.',
          es: 'Los pasos generan eventos de UAISense_Hearing cuyo volumen, radio e intervalo cambian al agacharse, caminar o correr, y se dibujan como anillos de ruido que se expanden.',
        },
      },
      {
        title: {
          en: 'Guard AI & Graduated Suspicion',
          es: 'IA del Guardia y Sospecha Graduada',
        },
        detail: {
          en: 'AStealthAIController uses AI Perception (sight + hearing) to drive Unaware → Suspicious → Investigating → Alerted, with waypoint patrol, last-known-position investigation, a hearing cap so noise alone never alerts, and a checkpoint reset.',
          es: 'AStealthAIController usa AI Perception (vista + oído) para pasar de Unaware → Suspicious → Investigating → Alerted, con patrulla por waypoints, investigación de la última posición, un tope para que el ruido solo nunca alerte y reinicio al checkpoint.',
        },
      },
      {
        title: {
          en: 'Interactive Lighting, Debug HUD & Scripted Capture',
          es: 'Luces Interactivas, HUD de Depuración y Captura Programada',
        },
        detail: {
          en: 'AStealthLightSwitch toggles the linked overhead lights; the HUD shows exposure, stance, and guard state; UStealthDemoComponent replays deterministic inputs for automated standalone recordings.',
          es: 'AStealthLightSwitch apaga y enciende las luces vinculadas; el HUD muestra exposición, postura y estado del guardia; UStealthDemoComponent reproduce entradas deterministas para grabaciones standalone automáticas.',
        },
      },
    ],
    clipGroups: [
      { id: 'all', label: { en: 'All Clips', es: 'Todos' } },
      { id: 'player', label: { en: 'Light & Noise', es: 'Luz y Ruido' } },
      { id: 'guard', label: { en: 'Guard AI', es: 'IA del Guardia' } },
    ],
    clips: [
      {
        id: 'unreal-light-exposure',
        group: 'player',
        src: '/videos/game-dev/unreal/Clip01_LightExposure.mp4',
        poster: '/images/game-dev/unreal/Clip01_LightExposure-poster.webp',
        title: {
          en: 'Shadow-to-Light Exposure',
          es: 'Exposición de Sombra a Luz',
        },
        caption: {
          en: 'Moving from the dark entry alcove toward the lit corridor with the real-time light exposure HUD and noise rings.',
          es: 'Desplazamiento desde el nicho oscuro hacia el pasillo iluminado con HUD de exposición lumínica y anillos de ruido en tiempo real.',
        },
      },
      {
        id: 'unreal-light-switch',
        group: 'player',
        src: '/videos/game-dev/unreal/Clip02_LightSwitch.mp4',
        poster: '/images/game-dev/unreal/Clip02_LightSwitch-poster.webp',
        title: {
          en: 'Light Switch Toggle (E)',
          es: 'Interruptor de Luces (E)',
        },
        caption: {
          en: 'Approaching the wall switch and turning off the overhead spotlights.',
          es: 'Acercamiento al interruptor de pared y apagado de las luces cenitales.',
        },
      },
      {
        id: 'unreal-noise-stance',
        group: 'player',
        src: '/videos/game-dev/unreal/Clip03_NoiseStance.mp4',
        poster: '/images/game-dev/unreal/Clip03_NoiseStance-poster.webp',
        title: {
          en: 'Sprint vs. Crouch Noise',
          es: 'Ruido al Correr vs. Agacharse',
        },
        caption: {
          en: 'Sprinting vs. crouching along the corridor, triggering noise rings and raising guard suspicion.',
          es: 'Correr frente a agacharse en el pasillo, generando anillos de ruido que elevan la sospecha del guardia.',
        },
      },
      {
        id: 'unreal-guard-investigation',
        group: 'guard',
        src: '/videos/game-dev/unreal/Clip04_GuardInvestigation.mp4',
        poster: '/images/game-dev/unreal/Clip04_GuardInvestigation-poster.webp',
        title: {
          en: 'Guard Hears & Investigates',
          es: 'El Guardia Escucha e Investiga',
        },
        caption: {
          en: 'The guard hears sprint footsteps, shifts to Suspicious / Investigating, and moves toward the last known noise position.',
          es: 'El guardia escucha pasos corriendo, pasa a Suspicious / Investigating y se desplaza hacia la última posición conocida del ruido.',
        },
      },
      {
        id: 'unreal-caught-reset',
        group: 'guard',
        src: '/videos/game-dev/unreal/Clip05_CaughtAndReset.mp4',
        poster: '/images/game-dev/unreal/Clip05_CaughtAndReset-poster.webp',
        title: {
          en: 'Sight Cone, Detection & Reset',
          es: 'Cono de Visión, Detección y Reinicio',
        },
        caption: {
          en: 'Stepping into the guard\'s sight cone to show suspicion building up and the checkpoint reset.',
          es: 'Entrada en el cono de visión del guardia para mostrar cómo sube la sospecha y el reinicio al checkpoint.',
        },
      },
    ],
  },
];
