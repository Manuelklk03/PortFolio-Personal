// Al cambiar de idioma desde la home, el lector llega a la misma sección en el otro idioma
// (los ids de sección están traducidos: #proyectos ↔ #projects) en vez de volver al inicio.
// El enlace lleva en data-sections el mapa «id en este idioma → id en el otro».

// Sección que ocupa la parte alta de la pantalla: la última cuyo borde superior ya pasó el 40 %.
function currentSection(sections: Record<string, string>): string {
  let found = "";
  document.querySelectorAll<HTMLElement>("main section[id]").forEach((section) => {
    if (section.id in sections && section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
      found = section.id;
    }
  });
  return found;
}

function refresh(link: HTMLAnchorElement, base: string): void {
  let sections: Record<string, string> = {};
  try {
    sections = JSON.parse(link.dataset.sections ?? "{}") as Record<string, string>;
  } catch {
    return;
  }
  const target = sections[currentSection(sections)] ?? "";
  link.setAttribute("href", target ? `${base}#${target}` : base);
}

export function initLangSwitch(): void {
  document.querySelectorAll<HTMLAnchorElement>("a[data-lang-link][data-home]").forEach((link) => {
    const base = link.getAttribute("href") ?? "/";
    // El enlace se actualiza justo antes de usarlo: ratón, teclado, toque o menú contextual.
    for (const type of ["pointerdown", "pointerenter", "focus", "click", "contextmenu"]) {
      link.addEventListener(type, () => refresh(link, base));
    }
  });
}
