// Idiomas del portfolio. El español vive en la raíz (`/`) y el inglés bajo `/en/`.
// Los textos de interfaz están en ui.ts; los de contenido (perfil y proyectos), en src/data.
import { ui, type Ui } from "./ui";

export type Lang = "es" | "en";
export const languages: Lang[] = ["es", "en"];
export const defaultLang: Lang = "es";

export function getUi(lang: Lang): Ui {
  return ui[lang];
}

// Sustituye {marcas} de un texto: format("Captura de {title}", { title: "X" }).
export function format(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

// Ruta de la home de cada idioma (con ancla opcional): "/" o "/en".
export function homePath(lang: Lang, hash = ""): string {
  const base = lang === defaultLang ? "/" : `/${lang}`;
  return hash ? `${base}#${hash}` : base;
}

// Ruta de la página de un proyecto: /proyectos/<id> o /en/projects/<id>.
export function projectPath(lang: Lang, id: string): string {
  return lang === "es" ? `/proyectos/${id}` : `/en/projects/${id}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === "es" ? "en" : "es";
}
