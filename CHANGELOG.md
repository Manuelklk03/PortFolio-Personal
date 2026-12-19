# Changelog

Este archivo recoge cambios relevantes completados. Las tareas futuras están en [docs/TAREAS.md](docs/TAREAS.md).

Sigue la organización de [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), con apartados como Añadido, Cambiado y Corregido cuando tengan contenido.

## Sin publicar

## [1.3.0] - 2026-12-19

### Añadido
- Autoscroll con el botón central del ratón con ancla propia en el estilo del sitio (el icono del navegador no se puede restilizar): pulsa la rueda, mueve el ratón hacia arriba o abajo y pulsa de nuevo o Esc para salir. En enlaces sigue abriendo la pestaña nueva.

## [1.2.4] - 2026-12-19

### Corregido
- Pantalla de Morfeo: ya no aparece el cursor del sistema junto al personalizado (se quita la regla que lo devolvía dentro de los diálogos).
- Las imágenes de Digital Fit (portada y capturas del diseño estoico) cambian de nombre para que ninguna caché del navegador sirva las antiguas.

## [1.2.3] - 2026-12-19

### Corregido
- El cursor personalizado también se ve sobre la pantalla de Morfeo y otros diálogos (el diálogo modal se pinta en la capa superior y lo tapaba): mientras hay un `<dialog>` abierto, el cursor se mueve dentro de él.

## [1.2.2] - 2026-12-18

### Corregido
- Revisión de accesibilidad de lo nuevo: los fondos en lienzo atienden cambio de tema y de tamaño con movimiento reducido, el pie del visor de capturas se anuncia a lectores de pantalla, los muestrarios de color y los enlaces del índice tienen objetivos táctiles mayores y las capturas se precargan también en táctil.

## [1.2.1] - 2026-12-18

### Corregido
- Prácticas 2023-2024 con el nombre de su ciclo (CFGM SMR, IES Conselleria Campanar), zona de trabajo igualada con el README de GitHub (remoto en España, Europa o donde sea si aceptan residentes) y ValveDex con Tailwind CSS y GSAP.
- PartePro: el texto ya no dice que no hay código; refleja la base de frontend en Vue 3 y el esqueleto de backend en Spring Boot que hay en su repositorio. El repositorio de Digital Fit apunta a su nombre actual (`Digital-Fit-2.0`).

## [1.2.0] - 2026-12-18

### Cambiado
- Fondos propios por sección, ligeros: puntos en Sobre mí, circuito con pulsos en Stack (lienzo), líneas de grafo en Proyectos, trama de código en CV, señal ASCII en Contacto (lienzo) y líneas de terminal en Terminal. Los lienzos solo corren con la sección a la vista y la pestaña activa, a ~24 fps y con la densidad del píxel limitada; con `prefers-reduced-motion` pintan un único fotograma.
- Sobre mí: la ficha va junto al retrato y el texto largo se reparte en tres tarjetas (qué he hecho, cómo trabajo, qué busco); «ls que-hago/» es una rejilla de fichas numeradas a todo el ancho. Sin huecos junto al texto y la sección baja de 1440 a ~1550 px en lugar de alargarse con la columna de texto.
- Proyectos como capítulos (`ProjectChapters.astro`, sustituye al recorrido `git log`): índice lateral con anclas y capítulo activo, un capítulo por proyecto con su portada en una ventana de terminal, visor de vistas (flechas, miniaturas, teclado, gesto, contador y ampliación en `<dialog>`), diff de funcionalidades y enlace al caso completo. Los proyectos en diseño muestran un plano de su alcance previsto, sin inventar capturas. Solo scroll normal de página, sin cálculos por fotograma al hacer scroll.
- Rendimiento en portátil: el nudo 3D ASCII se dibuja en un lienzo diminuto y se escribe como un solo bloque de texto (antes copiaba el lienzo entero y reconstruía una tabla HTML en cada fotograma), a 24 fps; el nombre en partículas deja de repintarse con el ratón quieto o lejos; y el fondo de rejilla solo repinta la zona con actividad y se apaga con el ratón quieto. Con la CPU frenada 4x: inicio en reposo de 22 a 60 fps y de 101 % a 34 % de CPU; con el ratón sobre el inicio de 17 a unos 55 fps.

### Corregido

- Las capturas y portadas de `/projects/` se revalidan en cada visita (antes se cacheaban un día y a algunos navegadores les seguía saliendo la imagen antigua de Digital Fit). Es una petición condicional con ETag, así que si no han cambiado pesa casi nada.
- «Sobre mí» en escritorio ya no deja huecos grandes a la izquierda: el retrato y la presentación van en una fila, y la historia, la ficha de datos y «ls que-hago/» se reparten en dos columnas debajo. En pantallas menores de 1024 px todo se apila.

### Cambiado

- Digital Fit: portada nueva y 4 capturas del diseño actual (Mi espacio, catálogo de entrenamientos, mapa y progreso), con texto alternativo en español e inglés.
- CV en español e inglés actualizados de nuevo (incluyen el catalán como idioma nativo).
- La galería de capturas de las páginas de detalle muestra una captura grande con flechas visibles sobre la imagen, contador, pie con su descripción y miniaturas para saltar a cualquiera. Sin JavaScript sigue siendo un carrusel que se desliza.
- CV en español y en inglés sustituidos por las versiones actualizadas (`public/cv/`).
- Furniro tiene portada y 4 capturas reales (backoffice de productos y pedidos, detalle de pedido y documentación Swagger de la API), con su texto alternativo en español e inglés.
- Enlace de LinkedIn actualizado a la nueva URL del perfil (`src/data/profile.ts`, README y `docs/PROYECTOS.md`).
- 2026-12-18: textos alineados con LinkedIn y GitHub tras completar el bootcamp Full Stack de The Bridge (dic 2026): cabecera «Desarrollador full stack junior» con MongoDB y DevOps añadidos a la línea de stack, formación como bootcamp completado conservando Santander Open Academy, Express y Kubernetes, idiomas EF SET como lectura C1/escucha C2, «qué hago» con NestJS/MongoDB/Docker/CI/CD sin quitar la línea de aprendizaje, y proyecto Furniro añadido tras ValveDex con captura del checkout. En español e inglés.

## [1.1.4] - 2026-12-11

### Corregido

- El cursor de terminal personalizado ahora carga también en las páginas de detalle de proyecto (y en el 404): `Cursor` pasa de `HomePage.astro` a `Layout.astro`.

## [1.1.3] - 2026-12-11

### Corregido

- 2026-12-11: al cambiar de idioma desde la pantalla de Morfeo, la página nueva vuelve a abrir Morfeo aunque ya hubiera un tema guardado (antes solo se abría si no había tema, así que parecía que la intro se saltaba). Conserva la posición de la página.

## [1.1.2] - 2026-12-11

### Cambiado

- 2026-12-11: las gafas de Neo salen con más calma (la primera a los ~1,6 s y luego cada 16-26 s), se quedan ~4 s y tienen un efecto nuevo: se trazan y se abren como un monitor CRT con parpadeo y destello, el código cae reflejado en las lentes, un brillo las recorre dos veces, un glitch las sacude a media pausa y al apagarse se deshacen en una ráfaga de caracteres.

### Corregido

- 2026-12-11: para quien aún no ha elegido tema, la página ya no se ve un instante antes de la pantalla de Morfeo (también al cambiar de idioma desde la intro): se oculta hasta que Morfeo está abierto.

## [1.1.1] - 2026-12-11

### Añadido

- 2026-12-11: el recorrido de proyectos es más visual y animado: cada fila cerrada muestra una miniatura de la portada (o las siglas del proyecto) y sus tecnologías con icono; la línea de `main` se rellena al bajar y cada nodo se enciende cuando la línea llega; la miniatura hace zoom al pasar el ratón y el detalle entra escalonado al abrir una fila. Con `prefers-reduced-motion` no hay movimiento y sin JavaScript todo sigue visible.

### Cambiado

- 2026-12-11: las gafas de Neo del retrato salen enseguida al terminar el montaje y se repiten cada pocos segundos (≈6-7 s) mientras el retrato está a la vista y la pestaña activa; antes salían una sola vez y el 60 % de las veces.

## [1.1.0] - 2026-12-11

### Añadido

- 2026-12-11: el recorrido de proyectos se rediseña como un `git log --graph`: cada proyecto es un commit en un grafo con carriles (terminado = `main`, en desarrollo = rama `feature`, en diseño = rama `draft`) y `HEAD` apunta al último abierto. Cada fila se despliega en su sitio con el detalle (vistas de portada y capturas, funcionalidades como diff, aportación, stack y enlaces), con «expandir todo» y teclado (flechas, Inicio, Fin). Sin JavaScript se ven todos desplegados.
- 2026-12-11: selector de idioma ES | EN como control segmentado bien visible (cabecera y pantalla de Morfeo, donde además muestra el nombre del idioma). Al cambiar de idioma desde la home se llega a la misma sección en el otro idioma, también al reabrir la intro con `./pill`.
- 2026-12-11: a veces, al terminar el montaje del retrato de «Sobre mí», aparecen unas gafas de Neo en los ojos: lentes estrechas sin aro que reflejan la lluvia de código, con encendido y apagado tipo CRT. No se muestran con `prefers-reduced-motion`.
- 2026-12-11: las páginas de detalle de proyecto muestran rama, fechas y tipo (cabecera y ficha), las funcionalidades como diff, la aportación como mensaje de commit y un `git log --oneline` con todos los proyectos para saber dónde estás en el recorrido.

### Cambiado

- 2026-12-11: «Sobre mí» reescrito (ES y EN) con resultados en formato X-Y-Z, palabras clave para selección de personal, cómo trabajo (pull requests, README, GitHub Actions, SonarQube Cloud, Docker) y cómo aprendo («me gusta entender cómo funciona lo que construyo»).

### Cambiado

- 2026-12-11: rendimiento: la intro de Morfeo se abre de inmediato (la lluvia de código arranca 250 ms después), el CSS va dentro del HTML para no bloquear el primer pintado, las imágenes y el CV llevan caché en `vercel.json`, y el retrato de «Sobre mí» no se deforma (`object-cover`). Lighthouse móvil sobre el build: LCP 2,0 → 1,7-1,9 s y Buenas prácticas 96 → 100.

### Añadido

- 2026-12-11: el portfolio está disponible en inglés en `/en` (y `/en/projects/<id>`), con selector de idioma en la cabecera, enlaces `hreflang`, sitemap con las dos versiones, terminal, intro de Morfeo y datos estructurados traducidos. Los textos de interfaz están en `src/i18n/ui.ts` y los de perfil y proyectos en `src/data`.
- 2026-12-11: CV en inglés (`public/cv/manuel-casinos-perez-english.pdf`): en `/en` es el CV por defecto (visor, descarga y terminal) y en español hay un botón para descargarlo.

### Cambiado

- 2026-12-11: CV en español actualizado con la versión de diciembre de 2026.
- 2026-12-11: textos de «Sobre mí», «Qué hago», proyectos y metadatos reescritos con palabras clave para selección de personal y la fórmula X-Y-Z de Google, solo con cifras reales de los CV (3 idiomas, 3 vías de contacto, 4 funciones).

### Añadido

- 2026-12-11: entran PulseWatch y PartePro como proyectos en diseño, y el orden de los proyectos pasa a ser cronológico (Digital Fit, Cerrajería NOA, ValveDex, PulseWatch y PartePro).

### Cambiado

- 2026-12-11: el nudo 3D del inicio se ve más (más opacidad y menos máscara en el borde izquierdo) en los tres temas.
- 2026-12-11: portadas nuevas de Digital Fit y ValveDex; ValveDex incluye Three.js en su stack. El estado «planificado» pasa a llamarse «en diseño».

### Corregido

- 2026-12-11: al cambiar de idioma desde la pantalla de Morfeo ya no se vuelve a la portada: la intro reabierta con `./pill` conserva la posición de la página.
- 2026-12-11: el texto oculto de las capturas de la galería ensanchaba la página en móvil (700 px en lugar de 390).
- 2026-12-11: la barra de progreso de la cabecera es más corta y el selector de idioma cabe sin partir el menú en dos líneas.
- 2026-12-10: la pantalla de Morfeo cabe entera en portátiles (el tamaño de la imagen depende de la altura de la ventana) y, al elegir píldora, la página aparece desde el inicio: la rueda sobre el diálogo ya no desplaza la página de detrás (Lenis).

## [1.0.1] - 2026-11-09

### Corregido

- 2026-11-09: con el tema Matrix, las letras animadas del nombre salían apagadas hasta pulsar: el CSS compilado acorta `#00ff66` a `#0f6` y las partículas no lo entendían.

## [1.0.0] - 2026-11-09

Primera versión pública del portfolio en https://manuelcasinos.es (Astro, React y Tailwind, desplegado en Vercel).

### Cambiado

- 2026-11-09: favicon y Apple Touch Icon propios con una figura de Neo en verde Matrix, legible a tamaño de pestaña.

### Añadido

- 2026-11-09: URL pública de Astro actualizada a `manuelcasinos.es` para canonical, metadatos sociales, robots.txt y sitemap.
- 2026-10-24: documentación inicial del proyecto (`AGENTS.md`, `CLAUDE.md`, `docs/`), modo de trabajo, flujo de GitHub y criterios para elegir plugins de Claude Code.
- 2026-10-24: `.claude/settings.json` con los plugins del proyecto, inventario en `docs/HERRAMIENTAS.md` y `.gitignore`.
- 2026-10-25: base del proyecto con Astro 7, React 19, Tailwind 4 y TypeScript estricto; comprobación de tipos con `npm run check`.
- 2026-10-25: reglas de código adaptadas a Astro, coordinación Claude + Codex en `CLAUDE.md` y README corregido.
- 2026-10-27: layout base `src/layouts/Layout.astro` (`lang="es"`, título, descripción, favicon y estilos de Tailwind) usado en la página de inicio.
- 2026-10-27: Prettier con `prettier-plugin-astro` para formatear los `.astro` en VS Code al guardar.
- 2026-10-27: paleta oscura como tema de Tailwind (`@theme`) y tipografía Geist / Geist Mono servida desde la propia web con la API de fuentes de Astro.
- 2026-10-28 a 2026-10-30: secciones con contenido de prueba, tarjetas de proyectos, SEO, página 404, shadcn/ui, Lenis, GSAP, componentes de React Bits y cursor personalizado (PR #12 a #26).
- 2026-10-31: inicio ASCII con un nudo 3D de Three.js dibujado con caracteres que sigue al ratón y el nombre en ASCII (figlet) que se descifra; paleta Abyss + Jade.
- 2026-10-31: el nudo 3D del fondo gira solo (ya no sigue al ratón) y tiene botón para pausarlo.
- 2026-10-31: rediseño «terminal elegante»: nombre con partículas ASCII interactivas, cursor en bloque, títulos con prompt, tarjetas tipo ventana de terminal, sección de currículum, contacto con correo, GitHub y LinkedIn, y colores más intensos.
- 2026-11-03: modal interactivo con Morfeo de Matrix en arte ASCII que ofrece la píldora roja (tema Matrix Phosphor) o azul (tema Abyss + Jade), accesible con teclado, atajos R/A/B/Esc, persistencia en localStorage, enlace ./pill en cabecera y comandos pill/matrix/theme en la terminal.

- 2026-11-08: «Sobre mí» con textos nuevos y las prácticas de Bonatel y App Informática en una sola fila; «ls que-hago/» reescrito; el CV va antes del contacto y la terminal queda al final.
- 2026-11-08: páginas de proyecto con la portada entera, carrusel de capturas a todo el ancho (relleno en Cerrajería NOA), textos y descripciones nuevos, y portadas de Digital Fit y ValveDex.
- 2026-11-08: configuración de Vercel (`vercel.json` con cabeceras de seguridad y caché) y `trailingSlash: "never"`.
- 2026-11-08: textos de las píldoras que explican qué cambia en cada tema, botón principal del CV en el inicio y imagen de Morfeo con prioridad de carga.

### Corregido

- 2026-11-09: en móvil, la pantalla de Morfeo ya no se corta por arriba (se centra solo si cabe y se puede desplazar si no) y el efecto de partículas del nombre solo reacciona al ratón, no se reinicia al hacer scroll y la onda expansiva se dispara con un toque.
- 2026-11-09: al entrar ya no aparece la píldora roja resaltada (el foco empieza en el diálogo) y el nudo 3D, las partículas del nombre y el retrato no arrancan hasta elegir píldora.
- 2026-11-08: Digital Fit figuraba con MySQL; usa PostgreSQL.

- 2026-10-31: imágenes de proyectos (eran SVG con extensión `.jpg`) y paquetes sin uso eliminados.
- 2026-10-31: revisión de UI: los scripts del layout y de la página ahora se empaquetan (antes `type="module"` los dejaba sin procesar), entradas de sección sin GSAP que ya no ocultan contenido al volver hacia arriba, cabecera no fija y enlaces de 44 px en móvil, CV solo cuando hay PDF, botón de pausa más claro, sin `console.log` ni `window as any`.
- 2026-10-31: proyectos como listado `ls -l`, «Sobre mí» con datos reales en formato clave-valor, tecnologías como listado, títulos de sección tipo comando, nudo 3D a la derecha y menos brillos.
- 2026-11-01: ASCII en toda la página: franja de transición del inicio, prompt vivo y barra de scroll en la cabecera, «Sobre mí» estilo neofetch con retrato ASCII, firmas de proyecto en ANSI Shadow, hover de selección de terminal, contacto en filas, 404 de terminal y sin esquinas redondeadas.
- 2026-11-01: retrato ASCII de Manuel en «Sobre mí», generado al compilar desde su foto.
- 2026-11-01: el retrato empieza en ASCII y la foto (sin fondo y en tonos jade) se monta fila a fila al llegar a «Sobre mí».
- 2026-11-01: el retrato mezcla el color real de la foto con el tono jade y se funde con el fondo (bordes ovalados difuminados y modo de fusión «lighten»).
- 2026-11-01: el retrato muestra más torso y más color real (70 %), para que se vea como una foto y no como una cara estampada.
- 2026-11-01: currículum en PDF con visor y descarga, y sección Stack con las tecnologías reales del CV.
- 2026-11-01: vista previa del CV integrada en el diseño (pdf.js) en lugar del visor de PDF del navegador.
- 2026-11-02: retrato en mosaico que se enfoca, terminal escribible, proyectos desplegables, títulos que se descifran y easter eggs.
- 2026-11-02: proyectos reales (Cerrajería NOA, Digital Fit y ValveDex) con sus enlaces, estado y aportación; captura de Cerrajería NOA.
- 2026-11-03: Morfeo en silueta con lluvia de Matrix y píldoras en cápsula; modo neutro hasta elegir píldora; retrato y colores copiables adaptados a cada tema.
- 2026-11-03: Morfeo en estarcido con fondo transparente y nueva animación de las píldoras (caída, flotación, foco y destello al elegir).
- 2026-11-04: contacto como terminal de correo con botón de copiar el correo, y fondo con rejilla ASCII que reacciona al ratón.
- 2026-11-05: página de detalle de cada proyecto (`/proyectos/<id>`) y tarjetas de proyecto en la home; `cat <id>` de la terminal enlaza al detalle (antes no encontraba el proyecto) y la cabecera funciona desde cualquier página.
- 2026-11-05: footer como cierre de terminal (secciones, perfiles, `exit` con cursor y botón de volver arriba).
- 2026-11-05: Stack con logos de una tinta que flotan (simple-icons), con glifos ASCII para JPA y REST / MVC.
- 2026-11-06: logos del Stack con color de marca al seleccionarlos, stack con logos en la página de detalle de proyecto, nombre del inicio más nítido y franja de transición sin ruido.
- 2026-11-06: página de detalle de proyecto rediseñada (portada, ficha lateral con stack y enlaces, navegación entre proyectos).
- 2026-11-06: sección del CV más elegante (hoja elevada, halo, degradado inferior, botón de descarga destacado) y la hoja se adapta al ancho.
- 2026-11-06: la foto de Sobre mí se monta con caracteres que vuelan y encajan en su sitio antes de enfocarse.
- 2026-11-06: temas más coherentes y con menos ruido (tokens alineados, una luz ambiental por tema, sin resplandores en texto, cursor y logos), nudo del inicio más tenue y campo ASCII más sobrio.
- 2026-11-06: datos completados (formación, prácticas e idiomas; Git, GitHub, Astro, PostgreSQL, Express.js y Python en el Stack; Leaflet en Digital Fit) y SEO técnico base (robots.txt, sitemap, datos estructurados) con la URL del sitio en un único sitio.
- 2026-11-06: SEO técnico revisado con claude-seo: imagen social real (la anterior era un SVG con extensión jpg), metas sociales completas, datos estructurados de perfil y de proyecto, y carga diferida de three.js.
- 2026-11-06: sección «Trabajo» con el método de trabajo de Manuel (5 pasos y una nota sobre la IA), enlazada desde el footer y la terminal.
- 2026-11-06: la sección «Trabajo» se sustituye por un mensaje personal en Sobre mí y la lista «¿Qué hago?» (borrador que Manuel ajustará).
- 2026-11-06: los proyectos de la home pasan de tarjetas a bloques grandes alternados con stack con logos y las acciones «Abrir web»/«Ver código» y «Más detalle».
- 2026-11-06: Sobre mí con enfoque (tres pilares) y método de trabajo en tono formal; en los bloques de proyecto, «Más detalle» pasa a ser la acción principal.
- 2026-11-06: Sobre mí con un texto personal en primera persona («Soy Manuel, soy de Valencia…») en lugar de los bloques de enfoque y método; «¿Qué hago?» pasa bajo la foto.
- 2026-11-06: el Stack va justo después de Sobre mí y antes de Proyectos; Sobre mí ya no repite «base» y «aprendiendo».
