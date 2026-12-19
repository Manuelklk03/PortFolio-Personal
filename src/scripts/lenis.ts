// Scroll suave con Lenis; con movimiento reducido se usa el scroll nativo.
import Lenis from "lenis";

let instance: Lenis | null = null;

// Instancia activa (null con movimiento reducido): otros scripts que mueven el scroll la necesitan,
// porque Lenis deshace los desplazamientos nativos que no pasan por él.
export function getLenis(): Lenis | null {
  return instance;
}

export function initLenis(): void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    autoRaf: true,
  });
  instance = lenis;

  // Si el usuario pide menos movimiento con la página abierta, vuelve el scroll nativo.
  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) {
      lenis.destroy();
      instance = null;
    }
  });
}
