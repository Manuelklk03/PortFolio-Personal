// Gafas de Neo sobre el retrato de «Sobre mí»: al terminar el montaje de la foto aparecen en los ojos,
// reflejan la lluvia de código de Matrix y se apagan; vuelven a salir de vez en cuando.
// Diseño: lentes pequeñas, estrechas y sin aro (casi «flotando»), puente y patillas de alambre fino.
//
// Secuencia (≈ 6 s): se trazan como una línea y se abren como un monitor CRT, un destello las enciende,
// el código cae reflejado en las lentes y un brillo las recorre; a media pausa un glitch las sacude;
// se apagan en una línea y se deshacen en una ráfaga de caracteres que suben.
// Todo con transform y opacity; el resplandor es fijo, no se anima.
const NAMESPACE = "http://www.w3.org/2000/svg";
// Centro de las gafas sobre el retrato recortado (en %): la línea de los ojos y el punto medio entre ellos.
const EYES = { x: 47.5, y: 37.1, width: 46 };
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.175, 1)";

const SHOW_MS = 4200; // tiempo con las gafas encendidas
const FIRST_DELAY_MS = 1600; // espera tras terminar el montaje del retrato
const GAP_MIN_MS = 16000; // espera entre apariciones
const GAP_MAX_MS = 26000;

const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789";
const COLUMNS = 5;
const ROWS = 9;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "0";

// Una columna de código por cada hueco de la lente: caracteres apilados que luego se desplazan hacia abajo.
function codeColumns(startX: number): string {
  let out = "";
  for (let c = 0; c < COLUMNS; c++) {
    const x = startX + c * 13;
    let chars = "";
    for (let r = 0; r < ROWS; r++) {
      chars += `<tspan x="${x}" dy="${r === 0 ? 0 : 7}">${glyph()}</tspan>`;
    }
    out += `<text data-code y="-2" font-size="7" font-family="monospace" fill="var(--color-accent)" opacity="0">${chars}</text>`;
  }
  return out;
}

// Dibuja las gafas: dos lentes oscuras y brillantes con un ligero giro hacia fuera, sin aro, unidas por
// un puente de alambre. Dentro de cada lente: el código reflejado, un reflejo diagonal, un brillo que
// recorre la lente y una capa de destello que se enciende al arrancar.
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
        <rect data-flash x="${x}" y="15" width="70" height="26" fill="var(--color-accent)" opacity="0" />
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

// Ráfaga de caracteres que suben desde las lentes al apagarse: es lo que queda de las gafas.
async function glyphBurst(root: HTMLElement): Promise<void> {
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = `position:absolute;left:${EYES.x}%;top:${EYES.y}%;width:${EYES.width}%;aspect-ratio:200/60;translate:-50% -45%;pointer-events:none;`;
  const animations: Animation[] = [];
  for (let i = 0; i < 16; i++) {
    const span = document.createElement("span");
    span.textContent = glyph();
    const lensSide = i % 2 === 0 ? 24 : 70; // % del ancho: cada ráfaga sale de una lente
    span.style.cssText = `position:absolute;left:${lensSide + (Math.random() - 0.5) * 34}%;top:48%;font:700 11px monospace;color:var(--color-accent);opacity:0;text-shadow:0 0 6px var(--color-accent);`;
    layer.appendChild(span);
    animations.push(
      span.animate(
        [
          { opacity: 0, transform: "translateY(0)" },
          { opacity: 1, transform: "translateY(-8px)", offset: 0.2 },
          { opacity: 0, transform: `translateY(${-26 - Math.random() * 26}px)` },
        ],
        { duration: 700 + Math.random() * 400, delay: Math.random() * 160, easing: EASE_OUT, fill: "both" },
      ),
    );
  }
  root.appendChild(layer);
  await Promise.all(animations.map((a) => a.finished));
  layer.remove();
}

// Devuelve una promesa que se cumple cuando las gafas ya se han apagado y retirado.
async function playNeoGlasses(root: HTMLElement): Promise<void> {
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = `position:absolute;left:${EYES.x}%;top:${EYES.y}%;width:${EYES.width}%;aspect-ratio:200/60;translate:-50% -45%;pointer-events:none;transform-origin:center;opacity:0;filter:drop-shadow(0 0 4px var(--color-accent));`;
  const svg = buildGlasses();
  svg.style.cssText = "display:block;width:100%;height:100%;overflow:visible;";
  host.appendChild(svg);
  root.appendChild(host);

  const code = [...svg.querySelectorAll<SVGTextElement>("[data-code]")];
  const shines = [...svg.querySelectorAll<SVGRectElement>("[data-shine]")];
  const flashes = [...svg.querySelectorAll<SVGRectElement>("[data-flash]")];

  try {
    // 1. Encendido: una línea que se traza de lado a lado, se abre en vertical y parpadea dos veces.
    await host.animate(
      [
        { opacity: 1, transform: "scale(0, 0.04)", offset: 0 },
        { opacity: 1, transform: "scale(1, 0.04)", offset: 0.3, easing: EASE_OUT },
        { opacity: 1, transform: "scale(1, 1)", offset: 0.62 },
        { opacity: 0.25, transform: "scale(1, 1)", offset: 0.7 },
        { opacity: 1, transform: "scale(1, 1)", offset: 0.78 },
        { opacity: 0.45, transform: "scale(1, 1)", offset: 0.86 },
        { opacity: 1, transform: "scale(1, 1)", offset: 1 },
      ],
      { duration: 900, easing: EASE_OUT, fill: "forwards" },
    ).finished;

    // Destello de las lentes al arrancar: se encienden de golpe y se asientan.
    flashes.forEach((flash) =>
      flash.animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 650, easing: "ease-out", fill: "forwards" }),
    );

    // 2. El código de Matrix aparece reflejado en las lentes y cae sin parar mientras están encendidas.
    code.forEach((column, i) => {
      const delay = Math.random() * 400;
      column.animate([{ opacity: 0 }, { opacity: 0.5 + Math.random() * 0.4 }], {
        duration: 450,
        delay,
        easing: "ease-out",
        fill: "forwards",
      });
      column.animate([{ translate: "0 0" }, { translate: "0 14px" }], {
        duration: 560 + (i % 4) * 150,
        delay,
        iterations: Infinity,
        easing: "linear",
      });
    });

    // Un brillo recorre cada lente al principio y otra vez hacia la mitad, de izquierda a derecha.
    [700, SHOW_MS * 0.55].forEach((start) =>
      shines.forEach((shine, i) =>
        shine.animate([{ translate: "0 0" }, { translate: "170px 0" }], {
          duration: 900,
          delay: start + i * 160,
          easing: EASE_IN_OUT,
          fill: "both",
        }),
      ),
    );

    // Glitch a mitad de pausa: las gafas se sacuden un instante.
    await wait(SHOW_MS * 0.5);
    await host.animate(
      [
        { transform: "translateX(0)", opacity: 1 },
        { transform: "translateX(-4px)", opacity: 0.6, offset: 0.2 },
        { transform: "translateX(3px)", opacity: 1, offset: 0.4 },
        { transform: "translateX(-2px)", opacity: 0.7, offset: 0.65 },
        { transform: "translateX(0)", opacity: 1 },
      ],
      { duration: 260, easing: "linear" },
    ).finished;
    await wait(SHOW_MS * 0.5 - 260);

    // 3. Apagado: sacudida, se aplasta en una línea con un destello y la línea se encoge hasta un punto.
    const off = host.animate(
      [
        { opacity: 1, transform: "translateX(0) scale(1, 1)", offset: 0 },
        { opacity: 1, transform: "translateX(-3px) scale(1, 1)", offset: 0.1 },
        { opacity: 0.5, transform: "translateX(3px) scale(1, 1)", offset: 0.2 },
        { opacity: 1, transform: "translateX(0) scale(1, 1)", offset: 0.3 },
        { opacity: 1, transform: "translateX(0) scale(1.06, 0.04)", offset: 0.62, easing: EASE_IN_OUT },
        { opacity: 1, transform: "translateX(0) scale(0, 0.04)", offset: 0.9 },
        { opacity: 0, transform: "translateX(0) scale(0, 0.04)", offset: 1 },
      ],
      { duration: 760, easing: EASE_OUT, fill: "forwards" },
    );
    flashes.forEach((flash) =>
      flash.animate([{ opacity: 0 }, { opacity: 0.7, offset: 0.55 }, { opacity: 0 }], {
        duration: 760,
        easing: "ease-out",
      }),
    );
    // La ráfaga de caracteres sale cuando la línea ya casi se ha cerrado.
    await wait(480);
    const burst = glyphBurst(root);
    await off.finished;
    host.remove();
    await burst;
  } catch {
    host.remove();
  }
}

// Las gafas salen poco después de terminar el montaje y se repiten cada cierto tiempo mientras el
// retrato está a la vista y la pestaña activa. Con prefers-reduced-motion no aparecen.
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
