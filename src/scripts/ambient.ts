// Fondos ligeros de sección que se dibujan en lienzo: «circuit» (Stack) y «signal» (Contacto).
// Reglas de coste: solo corren mientras la sección está a la vista y la pestaña activa, a ~24 fps,
// con la densidad del píxel limitada a 1.5 y sin leer el layout por fotograma. Con
// `prefers-reduced-motion` se pinta un único fotograma estático.
type Mode = "circuit" | "signal";

interface Path {
  points: { x: number; y: number }[];
  length: number;
  speed: number;
  offset: number;
}

const FRAME_MS = 1000 / 24;
const GRID = 48;
const SIGNAL_CHARS = "01·+*/<>{};=";

// Generador pseudoaleatorio con semilla, para que el circuito sea el mismo en cada visita.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function accentColor(): string {
  return getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "#3ee6c1";
}

function setup(host: HTMLElement, mode: Mode) {
  const base = document.createElement("canvas");
  const live = document.createElement("canvas");
  for (const canvas of [base, live]) {
    canvas.setAttribute("aria-hidden", "true");
    canvas.className = "absolute inset-0 h-full w-full";
    host.append(canvas);
  }
  const baseCtx = base.getContext("2d");
  const liveCtx = live.getContext("2d");
  if (!baseCtx || !liveCtx) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let color = accentColor();
  let paths: Path[] = [];
  let glyphs: { x: number; y: number; vx: number; ch: string; a: number }[] = [];

  const build = () => {
    const rect = host.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    for (const canvas of [base, live]) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    liveCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    color = accentColor();
    const rand = rng(mode === "circuit" ? 42 : 7);

    if (mode === "circuit") {
      const cols = Math.floor(width / GRID);
      const rows = Math.floor(height / GRID);
      const count = Math.min(22, Math.max(8, Math.round((cols * rows) / 14)));
      paths = [];
      for (let n = 0; n < count; n++) {
        let cx = Math.floor(rand() * cols);
        let cy = Math.floor(rand() * rows);
        const points = [{ x: cx * GRID, y: cy * GRID }];
        let horizontal = rand() > 0.5;
        const steps = 3 + Math.floor(rand() * 4);
        for (let s = 0; s < steps; s++) {
          const dist = (1 + Math.floor(rand() * 4)) * (rand() > 0.5 ? 1 : -1);
          if (horizontal) cx = Math.min(cols, Math.max(0, cx + dist));
          else cy = Math.min(rows, Math.max(0, cy + dist));
          points.push({ x: cx * GRID, y: cy * GRID });
          horizontal = !horizontal;
        }
        let length = 0;
        for (let i = 1; i < points.length; i++) {
          length += Math.hypot(points[i]!.x - points[i - 1]!.x, points[i]!.y - points[i - 1]!.y);
        }
        paths.push({ points, length, speed: 30 + rand() * 40, offset: rand() * Math.max(length, 1) });
      }
    } else {
      const total = Math.min(40, Math.max(14, Math.round(width / 28)));
      glyphs = Array.from({ length: total }, () => ({
        x: rand() * width,
        y: rand() * height,
        vx: 4 + rand() * 10,
        ch: SIGNAL_CHARS[Math.floor(rand() * SIGNAL_CHARS.length)] ?? "0",
        a: 0.14 + rand() * 0.26,
      }));
    }
    drawStatic();
  };

  // Capa fija: trazos del circuito y sus nodos. Se pinta una sola vez por tamaño o tema.
  const drawStatic = () => {
    baseCtx.clearRect(0, 0, width, height);
    if (mode !== "circuit") return;
    baseCtx.strokeStyle = color;
    baseCtx.fillStyle = color;
    baseCtx.lineWidth = 1;
    baseCtx.globalAlpha = 0.14;
    for (const path of paths) {
      baseCtx.beginPath();
      path.points.forEach((p, i) => (i === 0 ? baseCtx.moveTo(p.x, p.y) : baseCtx.lineTo(p.x, p.y)));
      baseCtx.stroke();
      for (const p of path.points) {
        baseCtx.beginPath();
        baseCtx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        baseCtx.fill();
      }
    }
    baseCtx.globalAlpha = 1;
  };

  const positionOnPath = (path: Path, distance: number) => {
    let d = distance % Math.max(path.length, 1);
    for (let i = 1; i < path.points.length; i++) {
      const a = path.points[i - 1]!;
      const b = path.points[i]!;
      const seg = Math.hypot(b.x - a.x, b.y - a.y);
      if (d <= seg) {
        const k = seg === 0 ? 0 : d / seg;
        return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
      }
      d -= seg;
    }
    return path.points[path.points.length - 1]!;
  };

  const drawLive = (time: number, dt: number) => {
    liveCtx.clearRect(0, 0, width, height);
    if (mode === "circuit") {
      liveCtx.fillStyle = color;
      for (const path of paths) {
        const pos = positionOnPath(path, path.offset + (time / 1000) * path.speed);
        liveCtx.globalAlpha = 0.18;
        liveCtx.beginPath();
        liveCtx.arc(pos.x, pos.y, 7, 0, Math.PI * 2);
        liveCtx.fill();
        liveCtx.globalAlpha = 0.85;
        liveCtx.beginPath();
        liveCtx.arc(pos.x, pos.y, 2.4, 0, Math.PI * 2);
        liveCtx.fill();
      }
    } else {
      liveCtx.fillStyle = color;
      liveCtx.font = "14px ui-monospace, monospace";
      for (const g of glyphs) {
        g.x += g.vx * dt;
        if (g.x > width + 12) g.x = -12;
        liveCtx.globalAlpha = g.a;
        liveCtx.fillText(g.ch, g.x, g.y);
      }
    }
    liveCtx.globalAlpha = 1;
  };

  let raf = 0;
  let running = false;
  let last = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < FRAME_MS) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    drawLive(now, dt);
  };
  const start = () => {
    if (running || reduced || document.hidden) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  build();
  drawLive(0, 0);

  // Tamaño y tema se atienden también con movimiento reducido (fotograma estático).
  let resizeTimer = 0;
  new ResizeObserver(() => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      build();
      drawLive(0, 0);
    }, 150);
  }).observe(host);
  window.addEventListener("themechange", () => {
    color = accentColor();
    drawStatic();
    drawLive(0, 0);
  });
  if (reduced) return;

  let visible = false;
  new IntersectionObserver(
    ([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) start();
      else stop();
    },
    { rootMargin: "100px" },
  ).observe(host);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (visible) start();
  });
}

export function initAmbient(): void {
  document.querySelectorAll<HTMLElement>("[data-ambient-canvas]").forEach((host) => {
    const mode = host.dataset.ambientCanvas;
    if (mode === "circuit" || mode === "signal") setup(host, mode);
  });
}
