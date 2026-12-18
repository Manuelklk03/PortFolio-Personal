import * as THREE from "three";

export interface AsciiSceneControls {
  setPaused: (paused: boolean) => void;
}

// Dibuja un nudo 3D con caracteres ASCII que gira solo dentro de `container`.
export function startAsciiScene(
  container: HTMLElement,
): AsciiSceneControls | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer();
  } catch {
    // Sin WebGL el inicio se queda sin fondo; el contenido no depende de él.
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 1, 1000);
  camera.position.z = 260;

  // La luz decide qué carácter sale en cada zona: más luz, carácter más denso.
  const light = new THREE.PointLight(0xffffff, 3, 0, 0);
  light.position.set(300, 300, 300);
  scene.add(light, new THREE.AmbientLight(0xffffff, 0.15));

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(70, 22, 160, 24),
    new THREE.MeshPhongMaterial({ flatShading: true }),
  );
  knot.rotation.set(0.4, 0.6, 0);
  scene.add(knot);

  // En vez de AsciiEffect (que copia el lienzo entero y reconstruye una tabla HTML en cada
  // fotograma) se dibuja el nudo en un lienzo diminuto de una celda por píxel, se leen esos
  // píxeles y se escribe un único bloque de texto. Mismo aspecto, mucho menos trabajo.
  const RAMP = " .:-=+*#%@";
  const CELL_W = 6.2;
  const CELL_H = 10.5;
  const output = document.createElement("pre");
  output.style.cssText = `margin:0;color:inherit;background:transparent;font:${CELL_H}px/${CELL_H}px monospace;letter-spacing:0;white-space:pre;overflow:hidden;position:absolute;inset:0;`;
  container.appendChild(output);
  let cols = 1;
  let rows = 1;
  let pixels = new Uint8Array(4);
  const context = renderer.getContext();

  const render = () => {
    renderer.render(scene, camera);
    context.readPixels(0, 0, cols, rows, context.RGBA, context.UNSIGNED_BYTE, pixels);
    const lines: string[] = [];
    // readPixels devuelve las filas de abajo arriba: se recorren al revés.
    for (let y = rows - 1; y >= 0; y--) {
      let line = "";
      const offset = y * cols * 4;
      for (let x = 0; x < cols; x++) {
        const level = (pixels[offset + x * 4] ?? 0) / 255;
        line += RAMP[Math.min(RAMP.length - 1, Math.floor(level * RAMP.length))];
      }
      lines.push(line);
    }
    output.textContent = lines.join("\n");
  };

  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    cols = Math.max(1, Math.floor(width / CELL_W));
    rows = Math.max(1, Math.floor(height / CELL_H));
    pixels = new Uint8Array(cols * rows * 4);
    // El lienzo tiene una celda por píxel; la cámara usa la proporción real para que no se deforme.
    renderer.setPixelRatio(1);
    renderer.setSize(cols, rows, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // El nudo se coloca en la mitad derecha para dejar libre el texto del inicio.
    const visibleHeight =
      2 *
      camera.position.z *
      Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    knot.position.x = visibleHeight * camera.aspect * 0.22;
    render();
  };
  resize();
  window.addEventListener("resize", resize);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = false;
  let visible = true;
  let frameId: number | null = null;
  let time = 0;
  let last = 0;

  const tick = (now: number) => {
    frameId = requestAnimationFrame(tick);
    // Unos 24 fotogramas por segundo bastan para un giro lento y ahorran batería.
    const delta = now - last;
    if (delta < 42) return;
    last = now;
    // El tiempo solo avanza mientras se anima, así al reanudar no da saltos.
    time += Math.min(delta, 100) / 1000;

    // Giro continuo con un ligero balanceo para que no parezca mecánico.
    knot.rotation.x = 0.4 + time * 0.25;
    knot.rotation.y = 0.6 + time * 0.35;
    knot.rotation.z = Math.sin(time * 0.6) * 0.3;
    knot.position.y = Math.sin(time * 0.8) * 8;
    render();
  };

  const update = () => {
    const shouldRun = visible && !paused && !reducedMotion.matches;
    if (shouldRun && frameId === null) {
      last = performance.now();
      frameId = requestAnimationFrame(tick);
    } else if (!shouldRun && frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    }
  };

  // Fuera de pantalla, en pausa o con movimiento reducido, el bucle se detiene del todo.
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    update();
  }).observe(container);
  reducedMotion.addEventListener("change", update);

  update();

  return {
    setPaused: (value) => {
      paused = value;
      update();
    },
  };
}
