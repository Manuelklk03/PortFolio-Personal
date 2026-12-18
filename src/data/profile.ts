// Datos personales públicos del portfolio (confirmados en los CV de Manuel, diciembre de 2026).
// Los textos del CV y de «Sobre mí» siguen la fórmula de Google X-Y-Z («logré X, medido por Y,
// haciendo Z») solo con cifras reales del CV: nada de métricas inventadas.
import type { Lang } from "@/i18n";

export const profile = {
  name: "Manuel Casinos Pérez",
  email: "manuelcp420@gmail.com",
  github: "https://github.com/Manuelklk03",
  linkedin: "https://www.linkedin.com/in/manuel-casinos-perez-valencia-desarrollador-full-stack-junior-java-typescript-react-angular-remoto/",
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
    role: "Desarrollador full stack junior en Valencia",
    about: [
      { key: "ubicación", value: "Valencia, España · Carné B" },
      {
        key: "formación",
        value: "CFGS Desarrollo de Aplicaciones Web (DAW) · IES Conselleria Campanar · 2024-2026",
      },
      {
        key: "bootcamp",
        value:
          "Full Stack · The Bridge y Santander Open Academy · completado en diciembre de 2026 (React, TypeScript, NestJS, Express, PostgreSQL, MongoDB, Docker, CI/CD, DevOps y Kubernetes)",
      },
      {
        key: "prácticas",
        value:
          "Bonatel (distribuidor Vodafone), desarrollo web, 2025-2026 · App Informática (Patraix), prácticas del CFGM Sistemas Microinformáticos y Redes (SMR) en el IES Conselleria Campanar, 2023-2024",
      },
      {
        key: "idiomas",
        value: "Español nativo · Inglés EF SET 71/100 (lectura C1, escucha C2), conversación sencilla",
      },
    ],
    aboutText: [
      "Soy Manuel, Desarrollador Full Stack Junior en Valencia, titulado en Desarrollo de Aplicaciones Web (DAW) y con el bootcamp Full Stack de The Bridge completado en diciembre de 2026. Mi base son Java y TypeScript: Spring Boot y NestJS para APIs REST con JPA y bases de datos relacionales, y Angular y React para las interfaces, con DevOps y automatización con IA.",
      "Entregué Digital Fit, mi proyecto final, con 4 funciones (autenticación, entrenamientos, estadísticas y mapa de centros), al conectar Angular y TypeScript con una API REST en Spring Boot y ejecutarla con Docker. Publiqué la web de Cerrajería NOA para un cliente real, en 3 idiomas y con 3 vías de contacto, con Next.js y SEO on-page. En mis prácticas en Bonatel diseñé un dashboard y mantuve el backend de aplicaciones de la empresa, con comprobaciones funcionales.",
      "Trabajo con las necesidades del usuario por delante y entregas en cambios pequeños: reviso el código en pull requests, documento las decisiones en el README y automatizo las comprobaciones con GitHub Actions y SonarQube Cloud. Uso Docker para tener entornos reproducibles.",
      "Me gusta entender cómo funciona lo que construyo, no solo que funcione: pregunto el porqué, pruebo y aprendo construyendo. Uso la IA como apoyo, pero lo que entra en el código lo reviso y lo decido yo. Busco mi primera oportunidad como desarrollador full stack junior, en un equipo donde seguir aprendiendo con Java, Spring Boot, Angular o React: Valencia presencial o híbrido, remoto en España, Europa o donde sea si aceptan residentes en España, incorporación inmediata.",
    ],
    whatIDo: [
      "APIs REST con Java, Spring Boot y JPA",
      "Interfaces con Angular y TypeScript, y vistas de servidor con Thymeleaf",
      "Webs responsive con React, Next.js y Astro, con SEO on-page",
      "Webs para clientes reales, del diseño a la publicación",
      "APIs con NestJS y Node.js sobre PostgreSQL y MongoDB, despliegue con Docker y CI/CD",
      "Aprendiendo PostgreSQL, Express.js y Kubernetes",
    ],
  },
  en: {
    role: "Junior full stack developer in Valencia",
    about: [
      { key: "location", value: "Valencia, Spain · Category B driving licence" },
      {
        key: "education",
        value: "Higher Vocational Diploma in Web Application Development (DAW) · IES Conselleria Campanar · 2024-2026",
      },
      {
        key: "bootcamp",
        value:
          "Full Stack · The Bridge and Santander Open Academy · completed in December 2026 (React, TypeScript, NestJS, Express, PostgreSQL, MongoDB, Docker, CI/CD, DevOps and Kubernetes)",
      },
      {
        key: "internships",
        value:
          "Bonatel (Vodafone distributor), web development, 2025-2026 · APP Informática (Patraix), internship for the Intermediate Vocational Diploma in IT Systems and Networks (SMR) at IES Conselleria Campanar, 2023-2024",
      },
      {
        key: "languages",
        value: "Spanish native · English EF SET 71/100 (reading C1, listening C2), basic conversational ability",
      },
    ],
    aboutText: [
      "I am Manuel, a Junior Full Stack Developer in Valencia with a Higher Vocational Diploma in Web Application Development (DAW) and the Full Stack bootcamp at The Bridge, completed in December 2026. My core is Java and TypeScript: Spring Boot and NestJS for REST APIs with JPA and relational databases, and Angular and React for user interfaces, with DevOps and AI automation.",
      "I delivered Digital Fit, my final project, with 4 features (authentication, workouts, statistics and a fitness centre map), by connecting Angular and TypeScript to a Spring Boot REST API and running it with Docker. I launched the Cerrajería NOA website for a real client, in 3 languages and with 3 contact options, using Next.js and on-page SEO. During my internship at Bonatel I designed a dashboard and maintained the back end of company applications, with functional checks.",
      "I put user needs first and deliver in small increments: I review code through pull requests, document decisions in the README and automate checks with GitHub Actions and SonarQube Cloud. I use Docker for reproducible environments.",
      "I like to understand how what I build works, not just that it works: I ask why, test, and learn by building. I use AI as support, but I review and decide what goes into the code. I am looking for my first opportunity as a junior full stack developer, on a team where I can keep learning with Java, Spring Boot, Angular or React: on-site or hybrid in Valencia, remote in Spain, Europe or anywhere that accepts residents of Spain, available to start immediately.",
    ],
    whatIDo: [
      "REST APIs with Java, Spring Boot and JPA",
      "User interfaces with Angular and TypeScript, and server-side views with Thymeleaf",
      "Responsive websites with React, Next.js and Astro, with on-page SEO",
      "Websites for real clients, from design to launch",
      "APIs with NestJS and Node.js on PostgreSQL and MongoDB, deployment with Docker and CI/CD",
      "Learning PostgreSQL, Express.js and Kubernetes",
    ],
  },
};
