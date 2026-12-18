# Estado actual y relevo

Última actualización: 18 de diciembre de 2026. **Versión publicada: 1.2.2** (tag `v1.2.2`); lo posterior está en «Sin publicar» del CHANGELOG.
Última sesión: proyectos como capítulos, Sobre mí editorial, fondos por sección, mejoras de rendimiento, capturas de Furniro y Digital Fit, galería nueva, LinkedIn y CV actualizados.

**Dominio:** `manuelcasinos.es` funciona en Vercel; `www` redirige (308) a la raíz. DNS en OVH. Search Console se registra como propiedad «Dominio» (TXT en `@`).

## Resumen del estado real

**Cambios del 18 dic (v1.2.0 y v1.2.1):** textos de PartePro y enlace de Digital Fit ajustados a sus repositorios (v1.2.1). `ProjectChapters.astro` sustituye al recorrido `git log` (índice lateral, capítulo por proyecto, visor de vistas y plano para los proyectos en diseño); Sobre mí con ficha junto al retrato y tres tarjetas; fondos propios por sección (`Section.astro` con `ambient` y `src/scripts/ambient.ts`); nudo 3D y rejilla de fondo más ligeros; portadas y capturas nuevas de Furniro y Digital Fit; galería de detalle rehecha; enlace de LinkedIn y CV nuevos; capturas con revalidación en `vercel.json`. Sin GSAP (decisión en `docs/DECISIONES.md`).

La web tiene la estructura completa de una página con diseño ASCII art y terminal elegante: cabecera con navegación, nudo 3D ASCII, partículas del nombre interactivas, sobre mí con retrato ASCII + mosaico enfocado, proyectos reales como tarjetas que enlazan a su página de detalle (`/proyectos/<id>`), stack técnico con logos flotantes que toman su color de marca al seleccionarlos, terminal interactiva ejecutable con comandos, visor de CV en PDF integrado y contacto.

**Cambios del 18 dic:** textos alineados con LinkedIn/GitHub (bootcamp The Bridge completado dic 2026, cabecera con MongoDB y DevOps, Furniro tras ValveDex, EF SET lectura C1/escucha C2), en ES y EN. `npm run check` sin errores y `npm run build` correcto (15 páginas). Pendiente: sustituir los PDF de CV cuando Manuel pase los nuevos post-bootcamp.

**Cambios del 10-11 dic:**
- Intro de Morfeo: la imagen se dimensiona con la altura de la ventana (`svh`) y el diálogo lleva `data-lenis-prevent`, así que cabe en portátiles y la página ya no aparece desplazada tras elegir píldora.
- Nudo 3D más visible (`text-accent/45`). Proyectos como recorrido (`ProjectRoute.astro` + `ProjectEntry.astro`), en orden cronológico, con PulseWatch y PartePro «en diseño». Portadas nuevas de Digital Fit y ValveDex.
- **Inglés:** rutas `/en` y `/en/projects/<id>` (español sigue en `/` y `/proyectos/<id>`). `src/i18n/` (idiomas, rutas y diccionario de interfaz), `src/data/profile.ts` y `src/data/projects.ts` con texto por idioma (`profileText`, `getProjects(lang)`). `HomePage.astro` y `ProjectPage.astro` sirven las dos lenguas. Selector `ES`/`EN` en la cabecera (lleva a la página equivalente), `hreflang`, sitemap con alternates.
- **CV:** `public/cv/manuel-casinos-perez.pdf` (ES) y `manuel-casinos-perez-english.pdf` (EN). El de la versión actual es el que se previsualiza, se descarga y abre la terminal; el otro es un botón extra.
- Textos con palabras clave y fórmula X-Y-Z, solo con cifras del CV.
- **Proyectos como `git log --graph` (rama `feature/recorrido-proyectos`):** `ProjectJourney.astro` sustituye al filtro por tecnología y a `ProjectRoute`/`ProjectEntry`. Cada proyecto es un commit con carriles según su estado y filas que se despliegan en su sitio (sin pestañas ni scroll propio: las pestañas con scroll horizontal se descartaron porque Manuel las sentía bloqueando el scroll). Selector `ES | EN` (`LangSwitch.astro` + `src/scripts/lang-switch.ts`) que conserva la sección al cambiar de idioma. Gafas de Neo al terminar el retrato (`src/scripts/neo-glasses.ts`, 60 % de las veces). Páginas de detalle con rama/fechas, diff de funcionalidades y `git log --oneline`.
- Rendimiento (PR #83): LCP móvil 1,7-1,9 s y Buenas prácticas 100 sobre el build; el TBT varía entre pasadas (10-250 ms).

**Cambio del 9 nov:** `public/favicon.svg`, `public/favicon.ico` y `public/apple-touch-icon.png` comparten un retrato vectorial de Neo simplificado para leerse a 16 px. El layout ya enlazaba los tres archivos, así que no necesitó cambios.

**Cambios del 8 nov (rama `feature/textos-que-hago-practicas`):** textos de «Sobre mí» y «ls que-hago/» nuevos; prácticas de Bonatel y App Informática (Patraix, 2023-2024) en una fila; orden final inicio, sobre mí, stack, proyectos, CV, contacto y terminal; páginas de proyecto con portada entera y carrusel de capturas a todo el ancho (solo Cerrajería NOA lo tiene relleno); portadas de Digital Fit y ValveDex; textos de proyecto nuevos y Digital Fit con PostgreSQL; `vercel.json` y `trailingSlash: "never"`.

**Nueva funcionalidad (3 nov):**
- **Morfeo en estarcido** (imagen generada por Codex para Manuel, `public/intro/morpheus.webp`, con el negro convertido en transparencia) sobre una lluvia de código de Matrix, con dos **píldoras en cápsula CSS** en las palmas: caen con rebote al abrir, flotan y laten, la que se apunta crece y la otra se atenúa, y al elegir su color inunda la pantalla antes de cambiar el tema.
- **Sin tema hasta elegir:** la web arranca en modo neutro (grises, `data-theme="neutral"`); omitir o Esc aplica la píldora azul.
- **Tema Matrix Phosphor (Píldora Roja):** activa la realidad verde fósforo de terminal (`#00FF66`, fondos `#030804`, bordes `#133a18`, brillo y luz radial verde).
- **Tema Abyss + Jade (Píldora Azul):** mantiene el tema base azul abismo y jade cian.
- **Persistencia y reactividad:** elección guardada en `localStorage`, script inline temprano en `<head>` para evitar parpadeos (FOUC), eventos reactivos para sincronizar las partículas del nombre en vivo, enlace `./pill` en la cabecera y comandos `pill`, `matrix` y `theme` en la terminal.

## Modo de trabajo

- **Modo plan:** cada paso o bloque grande se explica en texto (qué, por qué, archivos, comprobación).
- **Modo auto:** solo documentación o lo que Manuel pida expresamente.
- Terminal: **Git Bash**.
- Flujo de GitHub: ramas de feature, Conventional Commits y PR.

## Git

- Las PR #70 (`feature/textos-que-hago-practicas`) y #71 (`feature/favicon-neo`) están fusionadas en `main`. El cambio de dominio se trabaja en la PR #72 (`fix/dominio-es`). La PR #74 (`fix/intro-animaciones-y-foco`, 9 nov) retrasa las animaciones pesadas hasta elegir píldora (`src/scripts/intro-gate.ts`) y quita el resalte de la píldora roja al entrar.

## Comprobaciones (18 dic, producción v1.2.1)

- Lighthouse móvil sobre `manuelcasinos.es` y `/en`: rendimiento, accesibilidad, buenas prácticas y SEO a 100; LCP 1,4-1,6 s, TBT 0-20 ms, CLS 0.

## Comprobaciones (8-9 nov)

- `npm run check` (diagnóstico Astro y TypeScript) → 0 errores, 0 warnings, 0 hints.
- Lighthouse sobre el build (móvil / escritorio): inicio rendimiento 97 / 99, accesibilidad 100, SEO 100; Cerrajería NOA 97 / 100. LCP móvil 2,4-2,5 s (al límite). Sin desbordamiento horizontal a 1440, 768 y 390 px. Sin secretos ni vulnerabilidades (`npm audit` 0).
- `npm run build` → 5 páginas estáticas (`/`, `/404` y `/proyectos/<id>` ×3) compiladas limpiamente.
- Accesibilidad: `<dialog>` nativo, atajos de teclado (`R` roja, `A`/`B` azul, `Esc` salir), botón omitir, foco atrapado y bloqueo de scroll de fondo mientras el diálogo está abierto.
- Favicon (9 nov): inspección visual a 16, 32 y 512 px; `npm run check` sin diagnósticos; `npm run build` completo con las 6 fuentes descargadas. Persiste el aviso conocido del chunk de Three.js superior a 500 KB.

## Problemas conocidos

- `vercel.json` (cabeceras, URLs sin barra) no está probado hasta desplegar. Sin CSP: el script inline del tema en `Layout.astro` la complica.
- Sin ESLint ni SonarQube todavía.
- Chrome no está instalado en este equipo: las capturas se hacen con el Chromium de Playwright (`npx playwright install chromium`; script en el scratchpad con `chromium.launch()`).
- El proyecto no tiene tipos de Node (`@types/node`): no se puede importar `node:fs` en componentes.
- No editar archivos con `Set-Content` de PowerShell 5.1: añade BOM y puede romper el frontmatter de Astro.
- En Windows PowerShell, invocar `npm.cmd` en lugar del alias `.ps1` si las execution policies del sistema bloquean scripts locales.

## Datos o decisiones pendientes de Manuel


## Próximo paso concreto

1. Revisar en producción la `v1.1.4` (recorrido de proyectos, selector de idioma, gafas de Neo, detalle de proyecto) en escritorio y móvil.
2. Optimización (LCP móvil al límite, chunk de Three.js, imágenes) y capturas por secciones de Digital Fit y ValveDex (`gallery` en `src/data/projects.ts`) cuando haya demo.
3. ESLint + `npm run lint` y SonarQube. Digital Fit: añadir su demo cuando la beta 2.0 esté desplegada (hoy `digital-fit.netlify.app` devuelve 404).
