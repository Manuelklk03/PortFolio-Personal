// Datos personales públicos del portfolio (confirmados en los CV de Manuel, diciembre de 2026).
// Los textos del CV y de «Sobre mí» siguen la fórmula de Google X-Y-Z («logré X, medido por Y,
// haciendo Z») solo con cifras reales del CV: nada de métricas inventadas.
import type { Lang } from "@/i18n";

export const profile = {
  name: "Manuel Casinos Pérez",
  email: "manuelcp420@gmail.com",
  github: "https://github.com/Manuelklk03",
  linkedin: "https://www.linkedin.com/in/manuel-casinos-perez/",
};

// Un PDF por idioma (public/cv/). El CV por defecto de cada versión es el de su idioma.
export const cvFiles: Record<Lang, string> = {
  es: "/cv/manuel-casinos-perez.pdf",
  en: "/cv/manuel-casinos-perez-english.pdf",
};

interface ProfileText {
  // Puesto que se muestra en la terminal y en los datos estructurados.
  role: string;
  // Filas de «Sobre mí».
  about: { key: string; value: string }[];
  aboutText: string[];
  // «¿Qué hago?»: cosas concretas de su CV, no adjetivos.
  whatIDo: string[];
}

export const profileText: Record<Lang, ProfileText> = {
  es: {
    role: "Desarrollador web full stack junior en Valencia",
    about: [
      { key: "ubicación", value: "Valencia, España · Carné B" },
      {
        key: "formación",
        value: "CFGS Desarrollo de Aplicaciones Web (DAW) · IES Conselleria Campanar · 2024-2026",
      },
      {
        key: "en curso",
        value:
          "Desarrollo Full Stack · The Bridge y Santander Open Academy (React, Express, DevOps y Kubernetes)",
      },
      {
        key: "prácticas",
        value:
          "Bonatel (distribuidor Vodafone), desarrollo web, 2025-2026 · App Informática (Patraix), sistemas y redes, 2023-2024",
      },
      {
        key: "idiomas",
        value: "Español nativo · Inglés EF SET 71/100 (C2 MCER), conversación sencilla",
      },
    ],
    aboutText: [
      "Soy Manuel, desarrollador web full stack junior en Valencia, titulado en Desarrollo de Aplicaciones Web (DAW). Mi base son Java y Spring Boot para APIs REST con JPA y bases de datos relacionales, y Angular y TypeScript para las interfaces.",
      "Entregué Digital Fit, mi proyecto final, con 4 funciones (autenticación, entrenamientos, estadísticas y mapa de centros), al conectar Angular y TypeScript con una API REST en Spring Boot y ejecutarla con Docker. Publiqué la web de Cerrajería NOA para un cliente real, en 3 idiomas y con 3 vías de contacto, con Next.js y SEO on-page. En mis prácticas en Bonatel diseñé un dashboard y mantuve el backend de aplicaciones de la empresa, con comprobaciones funcionales.",
      "Trabajo con las necesidades del usuario por delante y entregas en cambios pequeños: reviso el código en pull requests, documento las decisiones en el README y automatizo las comprobaciones con GitHub Actions y SonarQube Cloud. Uso Docker para tener entornos reproducibles.",
      "Me gusta entender cómo funciona lo que construyo, no solo que funcione: pregunto el porqué, pruebo y aprendo construyendo. Uso la IA como apoyo, pero lo que entra en el código lo reviso y lo decido yo. Busco mi primer puesto como desarrollador web full stack, en un equipo donde seguir aprendiendo con Java, Spring Boot, Angular o React.",
    ],
    whatIDo: [
      "APIs REST con Java, Spring Boot y JPA",
      "Interfaces con Angular y TypeScript, y vistas de servidor con Thymeleaf",
      "Webs responsive con React, Next.js y Astro, con SEO on-page",
      "Webs para clientes reales, del diseño a la publicación",
      "Aprendiendo PostgreSQL, Express.js y Kubernetes",
    ],
  },
  en: {
    role: "Junior full stack web developer in Valencia",
    about: [
      { key: "location", value: "Valencia, Spain · Category B driving licence" },
      {
        key: "education",
        value: "Higher Vocational Diploma in Web Application Development (DAW) · IES Conselleria Campanar · 2024-2026",
      },
      {
        key: "ongoing",
        value:
          "Full Stack Development · The Bridge and Santander Open Academy (React, Express, DevOps and Kubernetes)",
      },
      {
        key: "internships",
        value:
          "Bonatel (Vodafone distributor), web development, 2025-2026 · APP Informática (Patraix), IT systems and networks, 2023-2024",
      },
      {
        key: "languages",
        value: "Spanish native · English EF SET 71/100 (CEFR C2), basic conversational ability",
      },
    ],
    aboutText: [
      "I am Manuel, a junior full stack web developer in Valencia with a Higher Vocational Diploma in Web Application Development (DAW). My core is Java and Spring Boot for REST APIs with JPA and relational databases, and Angular and TypeScript for user interfaces.",
      "I delivered Digital Fit, my final project, with 4 features (authentication, workouts, statistics and a fitness centre map), by connecting Angular and TypeScript to a Spring Boot REST API and running it with Docker. I launched the Cerrajería NOA website for a real client, in 3 languages and with 3 contact options, using Next.js and on-page SEO. During my internship at Bonatel I designed a dashboard and maintained the back end of company applications, with functional checks.",
      "I put user needs first and deliver in small increments: I review code through pull requests, document decisions in the README and automate checks with GitHub Actions and SonarQube Cloud. I use Docker for reproducible environments.",
      "I like to understand how what I build works, not just that it works: I ask why, test, and learn by building. I use AI as support, but I review and decide what goes into the code. I am looking for my first job as a full stack web developer, on a team where I can keep learning with Java, Spring Boot, Angular or React.",
    ],
    whatIDo: [
      "REST APIs with Java, Spring Boot and JPA",
      "User interfaces with Angular and TypeScript, and server-side views with Thymeleaf",
      "Responsive websites with React, Next.js and Astro, with on-page SEO",
      "Websites for real clients, from design to launch",
      "Learning PostgreSQL, Express.js and Kubernetes",
    ],
  },
};
