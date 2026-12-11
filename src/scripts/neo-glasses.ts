// Gafas de Neo sobre el retrato de «Sobre mí»: al terminar el montaje de la foto, a veces aparecen
// en los ojos, reflejan la lluvia de código de Matrix, un destello recorre las lentes y se apagan.
// Diseño: lentes pequeñas, estrechas y sin aro (casi «flotando»), puente y patillas de alambre fino.
// Entran y salen como un monitor CRT (una línea que se abre / se cierra) con transform y opacity;
// el resplandor es fijo, no se anima.
const NAMESPACE = "http://www.w3.org/2000/svg";
// Centro de las gafas sobre el retrato recortado (en %): la línea de los ojos y el punto medio entre ellos.
const EYES = { x: 47.5, y: 37.1, width: 46 };
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";
const SHOW_MS = 2000;

const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789";
const COLUMNS = 5;
const ROWS = 9;

// Una columna de código por cada hueco de la lente: caracteres apilados que luego se desplazan hacia abajo.
function codeColumns(startX: number): string {
  let out = "";
  for (let c = 0; c < COLUMNS; c++) {
    const x = startX + c * 13;
    let chars = "";
    for (let r = 0; r < ROWS; r++) {
      const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "0";
      chars += `<tspan x="${x}" dy="${r === 0 ? 0 : 7}">${glyph}</tspan>`;
    }
    out += `<text data-code y="-2" font-size="7" font-family="monospace" fill="var(--color-accent)" opacity="0">${chars}</text>`;
  }
  return out;
}

// Dibuja las gafas: dos lentes oscuras y brillantes con un ligero giro hacia fuera, sin aro, unidas por
// un puente de alambre. Dentro de cada lente: el código reflejado, un reflejo diagonal y un brillo nítido.
function buildGlasses(): SVGSVGElement {
  const svg = document.createElementNS(NAMESPACE, "svg");
  svg.setAttribute("viewBox", "0 0 200 60");
  svg.setAttribute("aria-hidden", "true");
  const lens = (x: number, tilt: number, id: string) => `
    <g transform="rotate(${tilt} ${x + 35} 30)">
      <clipPath id="${id}"><rect x="${x}" y="15" width="70" height="26" rx="13" /></clipPath>
      <rect x="${x}" y="15" width="70" height="26" rx="13" fill="url(#neo-lens)" />
      <g clip-path="url(#${id})">
        ${codeColumns(x + 4)}
        <path d="M${x - 4} 15 L${x + 34} 15 L${x + 14} 41 L${x - 6} 41 Z" fill="white" opacity="0.07" />
        <path d="M${x + 8} 16 L${x + 20} 16 L${x + 9} 40 L${x - 3} 40 Z" fill="var(--color-accent)" opacity="0.16" />
        <rect data-shine x="${x - 34}" y="0" width="24" height="60" fill="url(#neo-shine)" transform="skewX(-22)" />
      </g>
      <rect x="${x}" y="15" width="70" height="26" rx="13" fill="none" stroke="var(--color-accent)" stroke-opacity="0.35" stroke-width="0.8" />
      <path d="M${x + 12} 17.2 H${x + 46}" stroke="white" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round" />
    </g>`;
  svg.innerHTML = `
    <defs>
      <linearGradient id="neo-lens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0d1712" />
        <stop offset="0.6" stop-color="#030504" />
        <stop offset="1" stop-color="#000" />
      </linearGradient>
      <linearGradient id="neo-shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="white" stop-opacity="0" />
        <stop offset="0.5" stop-color="white" stop-opacity="0.85" />
        <stop offset="1" stop-color="white" stop-opacity="0" />
      </linearGradient>
    </defs>
    <path d="M84 21 Q100 15.5 116 21" fill="none" stroke="#0a0f0c" stroke-width="1.8" stroke-linecap="round" />
    <path d="M15 22 L1 17.5 M185 22 L199 17.5" fill="none" stroke="#0a0f0c" stroke-width="1.6" stroke-linecap="round" />
    ${lens(14, -2.5, "neo-clip-left")}
    ${lens(116, 2.5, "neo-clip-right")}
  `;
  return svg;
}

// Devuelve una promesa que se cumple cuando las gafas ya se han apagado y retirado.
async function playNeoGlasses(root: HTMLElement): Promise<void> {

  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = `position:absolute;left:${EYES.x}%;top:${EYES.y}%;width:${EYES.width}%;aspect-ratio:200/60;translate:-50% -45%;pointer-events:none;transform-origin:center;opacity:0;filter:drop-shadow(0 0 3px var(--color-accent));`;
  const svg = buildGlasses();
  svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible;";
  host.appendChild(svg);
  root.appendChild(host);

  // Encendido: una línea que se traza de lado a lado, se abre en vertical y parpadea una vez.
  const on = host.animate(
    [
      { opacity: 1, transform: "scale(0, 0.04)", offset: 0 },
      { opacity: 1, transform: "scale(1, 0.04)", offset: 0.4, easing: EASE_OUT },
      { opacity: 1, transform: "scale(1, 1)", offset: 0.75 },
      { opacity: 0.3, transform: "scale(1, 1)", offset: 0.84 },
      { opacity: 1, transform: "scale(1, 1)", offset: 1 },
    ],
    { duration: 560, easing: EASE_OUT, fill: "forwards" },
  );

  const code = [...svg.querySelectorAll<SVGTextElement>("[data-code]")];
  const shines = [...svg.querySelectorAll<SVGRectElement>("[data-shine]")];

  return on.finished
    .then(() => {
      // El código de Matrix aparece reflejado en las lentes y cae sin parar mientras están encendidas.
      code.forEach((column, i) => {
        const delay = Math.random() * 300;
        column.animate([{ opacity: 0 }, { opacity: 0.5 + Math.random() * 0.4 }], {
          duration: 350,
          delay,
          easing: "ease-out",
          fill: "forwards",
        });
        column.animate([{ translate: "0 0" }, { translate: "0 14px" }], {
          duration: 520 + (i % 4) * 140,
          delay,
          iterations: Infinity,
          easing: "linear",
        });
      });
      // Un destello recorre cada lente una vez, de izquierda a derecha.
      shines.forEach((shine, i) =>
        shine.animate([{ translate: "0 0" }, { translate: "170px 0" }], {
          duration: 750,
          delay: 600 + i * 140,
          easing: EASE_IN_OUT,
          fill: "both",
        }),
      );
      return new Promise<void>((resolve) => setTimeout(resolve, SHOW_MS));
    })
    // Apagado: un pequeño glitch lateral, se aplasta en una línea y la línea se encoge hasta un punto.
    .then(
      () =>
        host.animate(
          [
            { opacity: 1, transform: "translateX(0) scale(1, 1)", offset: 0 },
            { opacity: 1, transform: "translateX(-3px) scale(1, 1)", offset: 0.1 },
            { opacity: 0.5, transform: "translateX(3px) scale(1, 1)", offset: 0.2 },
            { opacity: 1, transform: "translateX(0) scale(1, 1)", offset: 0.3 },
            {
              opacity: 1,
              transform: "translateX(0) scale(1.05, 0.04)",
             
              offset: 0.62,
              easing: EASE_IN_OUT,
            },
            { opacity: 1, transform: "translateX(0) scale(0, 0.04)", offset: 0.9 },
            { opacity: 0, transform: "translateX(0) scale(0, 0.04)", offset: 1 },
          ],
          { duration: 520, easing: EASE_OUT, fill: "forwards" },
        ).finished,
    )
    .then(() => host.remove())
    .catch(() => host.remove());
}

// Las gafas salen poco después de terminar el montaje y se repiten cada pocos segundos mientras el
// retrato está a la vista y la pestaña activa. Con prefers-reduced-motion no aparecen.
const FIRST_DELAY_MS = 400;
const GAP_MIN_MS = 2500;
const GAP_MAX_MS = 4500;

export function startNeoGlassesLoop(root: HTMLElement): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let inView = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      inView = Boolean(entry?.isIntersecting);
    },
    { threshold: 0.3 },
  );
  observer.observe(root);

  const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
  const run = async () => {
    await wait(FIRST_DELAY_MS);
    while (root.isConnected) {
      // Si el retrato no se ve o la pestaña está en segundo plano, espera sin animar.
      if (!inView || document.visibilityState !== "visible") {
        await wait(800);
        continue;
      }
      await playNeoGlasses(root);
      await wait(GAP_MIN_MS + Math.random() * (GAP_MAX_MS - GAP_MIN_MS));
    }
    observer.disconnect();
  };
  void run();
}
