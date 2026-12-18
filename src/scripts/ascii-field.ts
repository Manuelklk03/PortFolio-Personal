// Fondo de toda la página: una rejilla muy tenue de caracteres que se "despiertan" cerca del ratón
// (cambian a caracteres más densos y brillan) y se apagan poco a poco al alejarse.
const CELL = 18;
const RADIUS = 130;
const RAMP = " .:-=+*#%@";

export function initAsciiField(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  let columns = 0;
  let rows = 0;
  let energy = new Float32Array(0);
  let base: HTMLCanvasElement | null = null;
  let color = "#3ee6c1";
  const pointer = { x: -9999, y: -9999 };
  let frameId: number | null = null;

  const readColor = () => {
    color =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-accent")
        .trim() || color;
  };

  // La rejilla quieta se dibuja una sola vez en un lienzo aparte.
  const drawBase = () => {
    base = document.createElement("canvas");
    base.width = canvas.width;
    base.height = canvas.height;
    const baseCtx = base.getContext("2d");
    if (!baseCtx) return;
    baseCtx.font = `12px monospace`;
    baseCtx.fillStyle = color;
    baseCtx.globalAlpha = 0.045;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < columns; x++) {
        baseCtx.fillText(
          (x * 7 + y * 13) % 11 === 0 ? ":" : ".",
          x * CELL,
          y * CELL + 12,
        );
      }
    }
  };

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.ceil(canvas.width / CELL);
    rows = Math.ceil(canvas.height / CELL);
    energy = new Float32Array(columns * rows);
    box = null;
    drawBase();
    render();
  };

  const render = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (base) ctx.drawImage(base, 0, 0);
  };

  // Zona de celdas con energía: solo ahí se borra, se recorre y se dibuja en cada fotograma.
  type Box = { x0: number; y0: number; x1: number; y1: number };
  let box: Box | null = null;

  // Solo se da energía cuando el ratón se ha movido; con el ratón quieto el brillo se apaga.
  let moved = false;

  const tick = () => {
    // Las celdas cercanas al ratón ganan energía; todas la pierden poco a poco.
    const minX = Math.max(0, Math.floor((pointer.x - RADIUS) / CELL));
    const maxX = Math.min(columns - 1, Math.ceil((pointer.x + RADIUS) / CELL));
    const minY = Math.max(0, Math.floor((pointer.y - RADIUS) / CELL));
    const maxY = Math.min(rows - 1, Math.ceil((pointer.y + RADIUS) / CELL));
    if (moved && maxX >= minX && maxY >= minY) {
      moved = false;
      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          const distance = Math.hypot(
            x * CELL + CELL / 2 - pointer.x,
            y * CELL + CELL / 2 - pointer.y,
          );
          const heat = Math.max(0, 1 - distance / RADIUS);
          const index = y * columns + x;
          energy[index] = Math.max(energy[index] ?? 0, heat);
        }
      }
      box = box
        ? {
            x0: Math.min(box.x0, minX),
            y0: Math.min(box.y0, minY),
            x1: Math.max(box.x1, maxX),
            y1: Math.max(box.y1, maxY),
          }
        : { x0: minX, y0: minY, x1: maxX, y1: maxY };
    }
    if (!box) {
      frameId = null;
      return;
    }

    // Solo se repinta el rectángulo con actividad: borrar y copiar la rejilla quieta de esa zona.
    const px = box.x0 * CELL;
    const py = box.y0 * CELL;
    const pw = (box.x1 - box.x0 + 1) * CELL;
    const ph = (box.y1 - box.y0 + 1) * CELL;
    ctx.clearRect(px, py, pw, ph);
    if (base) ctx.drawImage(base, px, py, pw, ph, px, py, pw, ph);
    ctx.font = `12px monospace`;
    ctx.fillStyle = color;

    let next: Box | null = null;
    for (let y = box.y0; y <= box.y1; y++) {
      for (let x = box.x0; x <= box.x1; x++) {
        const i = y * columns + x;
        const value = energy[i] ?? 0;
        if (value < 0.02) continue;
        const char =
          RAMP[Math.min(RAMP.length - 1, Math.floor(value * RAMP.length))] ?? ".";
        // Un poco de azar en los caracteres para que parezca código vivo.
        const shown =
          value > 0.5 && Math.random() < 0.08
            ? (RAMP[Math.floor(Math.random() * RAMP.length)] ?? char)
            : char;
        ctx.globalAlpha = Math.min(0.32, value * 0.38);
        ctx.fillText(shown, x * CELL, y * CELL + 12);
        const decayed = value * 0.92;
        energy[i] = decayed;
        if (decayed >= 0.02) {
          next = next
            ? {
                x0: Math.min(next.x0, x),
                y0: Math.min(next.y0, y),
                x1: Math.max(next.x1, x),
                y1: Math.max(next.y1, y),
              }
            : { x0: x, y0: y, x1: x, y1: y };
        } else {
          energy[i] = 0;
        }
      }
    }
    ctx.globalAlpha = 1;
    box = next;

    // Sin actividad el bucle se detiene hasta que el ratón vuelva a moverse.
    frameId = box ? requestAnimationFrame(tick) : null;
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    moved = true;
    if (frameId === null) frameId = requestAnimationFrame(tick);
  };

  const enable = () => {
    if (!reducedMotion.matches && finePointer.matches) {
      window.addEventListener("pointermove", onMove, { passive: true });
    } else {
      window.removeEventListener("pointermove", onMove);
    }
  };

  readColor();
  resize();
  enable();
  window.addEventListener("resize", resize);
  reducedMotion.addEventListener("change", enable);
  document.documentElement.addEventListener("pointerleave", () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });
  // Al cambiar de píldora la rejilla toma el color del nuevo tema.
  window.addEventListener("themechange", () => {
    readColor();
    drawBase();
    render();
  });
}
