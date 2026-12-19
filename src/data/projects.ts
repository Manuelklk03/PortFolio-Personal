// Proyectos reales de Manuel (datos de sus CV y de los README de cada proyecto, dic. 2026).
// Los textos siguen la fórmula X-Y-Z de Google solo con cifras reales: 3 idiomas, 3 vías de
// contacto y 4 funciones. Lo que está en diseño se dice tal cual, sin inventar avances.
import type { Lang } from "@/i18n";

export interface ProjectImage {
  // Ruta dentro de public/ (capturas de 1200x750, mejor en .webp).
  src: string;
  // Descripción de lo que se ve, para lectores de pantalla.
  alt: string;
}

// Lo que no depende del idioma.
interface ProjectBase {
  id: string;
  title: string;
  // Siglas que se dibujan en letras de bloque junto al proyecto (2-4 caracteres).
  monogram: string;
  technologies: string[];
  status: "completed" | "in-progress" | "planned";
  image?: string;
  // Rutas de las capturas del carrusel de la página de detalle (opcional; sin ellas no se muestra).
  gallery?: string[];
  // Imagen para compartir en redes (JPG de 1200x630); sin ella se usa la general del sitio.
  ogImage?: string;
  repo?: string;
  demo?: string;
}

// Lo que se traduce.
interface ProjectText {
  // Etiqueta corta de tipo y fechas, para el recorrido de la home (datos del CV).
  kind: string;
  period?: string;
  description: string;
  personalContribution: string;
  // Funcionalidades que se listan en la página de detalle (opcional).
  features?: string[];
  // Texto alternativo de cada captura del carrusel, en el mismo orden que `gallery`.
  galleryAlts?: string[];
}

export interface Project extends Omit<ProjectBase, "gallery">, ProjectText {
  gallery?: ProjectImage[];
}

const base: ProjectBase[] = [
  {
    id: "digital-fit",
    title: "Digital Fit",
    monogram: "DF",
    technologies: ["Angular", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Docker", "Leaflet"],
    status: "in-progress",
    image: "/projects/digital-fit-estoico.webp",
    gallery: [
      "/projects/digital-fit-estoico-mi-espacio.webp",
      "/projects/digital-fit-estoico-entrenamientos.webp",
      "/projects/digital-fit-estoico-mapa.webp",
      "/projects/digital-fit-estoico-progreso.webp",
    ],
    repo: "https://github.com/Manuelklk03/Digital-Fit-2.0",
  },
  {
    id: "cerrajeria-noa",
    title: "Cerrajería NOA",
    monogram: "NOA",
    technologies: ["Next.js", "React"],
    status: "completed",
    image: "/projects/cerrajeria-noa.webp",
    gallery: [
      "/projects/cerrajeria-noa-servicios.webp",
      "/projects/cerrajeria-noa-trabajos.webp",
      "/projects/cerrajeria-noa-cobertura.webp",
    ],
    ogImage: "/projects/cerrajeria-noa-og.jpg",
    demo: "https://cerrajerianoa.es/es",
  },
  {
    id: "valvedex",
    title: "ValveDex",
    monogram: "VDX",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "GSAP"],
    status: "in-progress",
    image: "/projects/valvedex.webp",
    repo: "https://github.com/Manuelklk03/ValveDex",
  },
  {
    id: "furniro",
    title: "Furniro",
    monogram: "FUR",
    technologies: ["React", "TypeScript", "NestJS", "PostgreSQL", "Docker", "CI/CD"],
    status: "completed",
    image: "/projects/furniro.webp",
    gallery: [
      "/projects/furniro-productos.webp",
      "/projects/furniro-pedidos.webp",
      "/projects/furniro-detalle-pedido.webp",
      "/projects/furniro-api.webp",
    ],
    repo: "https://github.com/migueldonaire/furniro-bootcamp-fullstack",
  },
  {
    id: "pulsewatch",
    title: "PulseWatch",
    monogram: "PW",
    technologies: ["React", "Python", "FastAPI", "PostgreSQL"],
    status: "planned",
    repo: "https://github.com/Manuelklk03/PulseWatch",
  },
  {
    id: "partepro",
    title: "PartePro",
    monogram: "PP",
    technologies: ["Vue 3", "TypeScript", "Spring Boot", "PostgreSQL"],
    status: "planned",
    repo: "https://github.com/Manuelklk03/PartePro",
  },
];

const text: Record<Lang, Record<string, ProjectText>> = {
  es: {
    "digital-fit": {
      kind: "Proyecto final de DAW",
      period: "feb–jun 2026",
      description:
        "Entregué Digital Fit, mi proyecto final de DAW, una aplicación web para organizar el entrenamiento con 4 funciones: autenticación, entrenamientos, estadísticas y mapa de centros. Conecté Angular y TypeScript con una API REST en Java y Spring Boot, añadí mapas con Leaflet y OpenStreetMap, y la ejecuto con Docker. Ahora la renuevo como Digital-Fit 2.0.",
      personalContribution:
        "Hice la API REST con Spring Boot, la estructura del frontend en Angular y el funcionamiento de la aplicación. Para los mapas con Leaflet me apoyé en IA. Por ahora se ejecuta en local con Docker; todavía no está publicada.",
      features: [
        "Registro e inicio de sesión, con roles de usuario y de administrador",
        "Entrenamientos propios, copiados del catálogo o de la comunidad, y publicables para otros usuarios",
        "Historial de entrenamientos realizados y estadísticas de actividad",
        "Mapa con centros privados y lugares públicos (Leaflet y OpenStreetMap)",
        "Tickets de soporte con conversación, gestionados por administradores",
      ],
      galleryAlts: [
        "Digital Fit, Mi espacio: bienvenida con acceso rápido y guía de primeros pasos con barra de progreso",
        "Digital Fit, catálogo de entrenamientos base con filtros, nivel, duración y botón para añadirlos a tus entrenamientos",
        "Digital Fit, mapa de Valencia con gimnasios, zonas de calistenia y polideportivos, y la lista de lugares encontrados",
        "Digital Fit, progreso: resumen de actividad con entrenamientos realizados, minutos, media por entreno y duración de las últimas sesiones",
      ],
    },
    "cerrajeria-noa": {
      kind: "Web para cliente",
      period: "ago–sep 2026",
      description:
        "Publiqué la web de una cerrajería de Valencia con servicio a domicilio las 24 horas, en 3 idiomas (español, valenciano e inglés) y con 3 vías de contacto: llamada, WhatsApp y mapa. La construí con Next.js, diseño responsive, internacionalización (i18n) y SEO on-page.",
      personalContribution:
        "La hice entera para un cliente real: diseño, desarrollo, los tres idiomas, el mapa, el botón de WhatsApp y la publicación en su propio dominio (cerrajerianoa.es).",
      features: [
        "Servicios y trabajos realizados, para que el cliente vea qué se hace antes de llamar",
        "Español, valenciano e inglés",
        "Mapa de Google Maps con la ubicación",
        "Botones de llamada y de WhatsApp para contactar directamente",
      ],
      galleryAlts: [
        "Sección de servicios de Cerrajería NOA, con tarjetas de apertura de puertas y cambio de bombín y cerradura",
        "Sección de trabajos realizados de Cerrajería NOA, con fotos de aperturas y persianas",
        "Sección de zona de cobertura de Cerrajería NOA, con el servicio a domicilio en Valencia y alrededores",
      ],
    },
    valvedex: {
      kind: "Proyecto personal",
      description:
        "Desarrollo ValveDex, una enciclopedia interactiva de los videojuegos de Valve inspirada en una Pokédex, con fichas y escenas interactivas para Half-Life y dos expansiones, con Next.js, TypeScript y Three.js. Organizo el código por funcionalidad y documento el alcance de cada versión.",
      personalContribution:
        "Proyecto personal que desarrollo yo para reforzar React, TypeScript y Next.js con una aplicación completa. Sigue en desarrollo.",
      features: [
        "Recorrido por niveles: universos, juegos, apartados y fichas",
        "Cada universo y cada juego con su propia paleta de color",
        "Fichas de armas, mapas y personajes con descripción y fuentes",
        "Contenido por fases: primero Half-Life, Opposing Force y Blue Shift, después el resto de sagas",
      ],
    },
    furniro: {
      kind: "Proyecto final de bootcamp en equipo",
      period: "dic 2026",
      description:
        "Construí Furniro en equipo, la tienda online de muebles que fue el proyecto final del bootcamp Full Stack de The Bridge: tres semanas trabajando como una empresa real, con GitHub Flow, pull requests revisadas, staging y CI/CD. Estuve en el equipo del checkout, con el flujo completo de compra, desde el carrito hasta la confirmación del pedido.",
      personalContribution:
        "Equipo del checkout con Pablo, revisión de código entre compañeros y defensa final el 17 de diciembre de 2026. Proyecto formativo en equipo, no un empleo.",
      features: [
        "Catálogo con filtros y búsqueda",
        "Ficha de producto y carrito",
        "Checkout con resumen, IVA, envío y métodos de pago",
        "Backoffice y API con JWT y Swagger",
      ],
      galleryAlts: [
        "Backoffice de Furniro: listado de productos con imagen, categoría, precio sin IVA, stock y estado",
        "Backoffice de Furniro: listado de pedidos con filtros por estado y búsqueda por pedido o cliente",
        "Backoffice de Furniro: detalle de un pedido con productos, IVA, envío, total, cliente y dirección de entrega",
        "Documentación Swagger de la API de Furniro, con los endpoints de autenticación, productos y pedidos",
      ],
    },
    pulsewatch: {
      kind: "Monitorización web y de APIs",
      description:
        "Monitorización de webs y APIs en 3 pasos: registrar un monitor HTTP, ejecutar una comprobación y consultar el resultado. Está en fase de diseño: tiene el flujo definido y la arquitectura prevista (React, Python, FastAPI, PostgreSQL y un worker programado), todavía sin demo.",
      personalContribution:
        "Proyecto personal en diseño. He definido el flujo de tres pasos y la arquitectura prevista; la implementación está por hacer.",
      features: [
        "Registrar un monitor HTTP",
        "Ejecutar una comprobación y guardar el resultado",
        "Consultar el resultado de cada comprobación",
        "Worker programado para repetir las comprobaciones (previsto)",
      ],
    },
    partepro: {
      kind: "Gestión de intervenciones técnicas",
      description:
        "Gestión de avisos e intervenciones para técnicos a domicilio en 4 pasos: recibir un aviso, asignar una visita, registrar la intervención y emitir el parte. Está en fase de diseño: hay una base de frontend en Vue 3 y TypeScript y un esqueleto de backend en Spring Boot con migración de base de datos, pero el recorrido todavía no se puede usar.",
      personalContribution:
        "Proyecto personal en diseño. He documentado el flujo de cuatro pasos y el stack, y he creado la base de frontend y el esqueleto del backend; faltan el recorrido funcional, la demo y la validación con usuarios.",
      features: [
        "Recibir un aviso de un cliente",
        "Asignar una visita a un técnico",
        "Registrar la intervención realizada",
        "Emitir el parte de la intervención",
      ],
    },
  },
  en: {
    "digital-fit": {
      kind: "Final Web Development project",
      period: "Feb–Jun 2026",
      description:
        "I delivered Digital Fit, my final Web Development project, a web app for organising training with 4 features: authentication, workouts, statistics and a fitness centre map. I connected Angular and TypeScript to a Java and Spring Boot REST API, added Leaflet and OpenStreetMap maps, and run it with Docker. I am now rebuilding it as Digital-Fit 2.0.",
      personalContribution:
        "I built the REST API with Spring Boot, the Angular frontend structure and how the application works. I used AI as support for the Leaflet maps. For now it runs locally with Docker; it is not published yet.",
      features: [
        "Sign-up and login, with user and administrator roles",
        "Own workouts, copied from the catalogue or the community, and shareable with other users",
        "History of completed workouts and activity statistics",
        "Map with private centres and public places (Leaflet and OpenStreetMap)",
        "Support tickets with a conversation, handled by administrators",
      ],
      galleryAlts: [
        "Digital Fit, My space: welcome with quick actions and a getting-started guide with a progress bar",
        "Digital Fit, base workout catalogue with filters, level, duration and a button to add them to your workouts",
        "Digital Fit, map of Valencia with gyms, calisthenics areas and sports centres, plus the list of places found",
        "Digital Fit, progress: activity summary with completed workouts, minutes, average per workout and the duration of recent sessions",
      ],
    },
    "cerrajeria-noa": {
      kind: "Client website",
      period: "Aug–Sep 2026",
      description:
        "I launched the website of a locksmith in Valencia with a 24-hour home service, in 3 languages (Spanish, Valencian and English) and with 3 contact options: phone call, WhatsApp and a map. I built it with Next.js, responsive design, internationalisation (i18n) and on-page SEO.",
      personalContribution:
        "I built all of it for a real client: design, development, the three languages, the map, the WhatsApp button and the launch on their own domain (cerrajerianoa.es).",
      features: [
        "Services and completed jobs, so customers see what is done before calling",
        "Spanish, Valencian and English",
        "Google Maps map with the location",
        "Call and WhatsApp buttons to get in touch directly",
      ],
      galleryAlts: [
        "Services section of Cerrajería NOA, with cards for door opening and lock and cylinder changes",
        "Completed jobs section of Cerrajería NOA, with photos of door openings and shutters",
        "Coverage area section of Cerrajería NOA, with the home service in Valencia and surrounding areas",
      ],
    },
    valvedex: {
      kind: "Personal project",
      description:
        "I am building ValveDex, an interactive encyclopedia of Valve's video games inspired by a Pokédex, with entries and interactive scenes for Half-Life and two expansions, using Next.js, TypeScript and Three.js. I organise the code by feature and document the scope of each release.",
      personalContribution:
        "A personal project I develop myself to strengthen React, TypeScript and Next.js with a complete application. It is still in development.",
      features: [
        "Level-by-level navigation: universes, games, sections and entries",
        "Each universe and each game with its own colour palette",
        "Weapon, map and character entries with descriptions and sources",
        "Content in phases: Half-Life, Opposing Force and Blue Shift first, then the other sagas",
      ],
    },
    furniro: {
      kind: "Team bootcamp final project",
      period: "Dec 2026",
      description:
        "I built Furniro as part of a team, the online furniture store that was the final project of The Bridge Full Stack bootcamp: three weeks working like a real company, with GitHub Flow, reviewed pull requests, staging and CI/CD. I was on the checkout team, building the complete purchase flow, from cart to order confirmation.",
      personalContribution:
        "Checkout team with Pablo, peer code reviews and final defence on 17 December 2026. A team training project, not a job.",
      features: [
        "Catalogue with filters and search",
        "Product page and cart",
        "Checkout with summary, VAT, shipping and payment methods",
        "Back office and API with JWT and Swagger",
      ],
      galleryAlts: [
        "Furniro back office: product list with image, category, price before VAT, stock and status",
        "Furniro back office: order list with status filters and search by order or customer",
        "Furniro back office: order detail with products, VAT, shipping, total, customer and delivery address",
        "Swagger documentation of the Furniro API, with the authentication, products and orders endpoints",
      ],
    },
    pulsewatch: {
      kind: "Website and API monitoring",
      description:
        "Website and API monitoring in 3 steps: register an HTTP monitor, run a check and view the result. It is in the design phase: the flow is defined and the architecture is planned (React, Python, FastAPI, PostgreSQL and a scheduled worker), with no demo yet.",
      personalContribution:
        "A personal project in design. I have defined the three-step flow and the planned architecture; the implementation is still to do.",
      features: [
        "Register an HTTP monitor",
        "Run a check and store the result",
        "View the result of each check",
        "Scheduled worker to repeat the checks (planned)",
      ],
    },
    partepro: {
      kind: "Field service management",
      description:
        "Request and visit management for technicians working at customers' homes, in 4 steps: receive a service request, schedule a visit, record the work and issue a service report. It is in the design phase: there is a Vue 3 and TypeScript front-end base and a Spring Boot back-end skeleton with a database migration, but the flow cannot be used yet.",
      personalContribution:
        "A personal project in design. I have documented the four-step flow and the stack, and built the front-end base and the back-end skeleton; the working flow, a demo and validation with users are still missing.",
      features: [
        "Receive a service request from a customer",
        "Assign a visit to a technician",
        "Record the work carried out",
        "Issue the service report",
      ],
    },
  },
};

// Proyectos con los textos del idioma pedido, en orden cronológico del recorrido.
export function getProjects(lang: Lang): Project[] {
  return base.map(({ gallery, ...project }) => {
    const copy = text[lang][project.id];
    if (!copy) throw new Error(`Falta el texto de ${project.id} en ${lang}`);
    return {
      ...project,
      ...copy,
      gallery: gallery?.map((src, index) => ({
        src,
        alt: copy.galleryAlts?.[index] ?? "",
      })),
    };
  });
}

// Ids para generar una página por proyecto (los mismos en todos los idiomas).
export const projectIds = base.map((project) => project.id);
