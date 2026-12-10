// Terminal escribible: el visitante teclea comandos y la web responde y navega.
// Todo se escribe con textContent o elementos creados a mano: nunca se inserta HTML del usuario.
import { applyTheme, getSavedTheme, openPillModal } from "./theme";
import type { Ui } from "../i18n/ui";

export type TerminalStrings = Ui["terminal"];

// Sustituye las {marcas} de un texto del diccionario.
const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

export interface TerminalData {
  name: string;
  role: string;
  email: string;
  github: string;
  linkedin: string;
  cvUrl: string | null;
  // Textos de la terminal en el idioma de la página.
  strings: TerminalStrings;
  about: { key: string; value: string }[];
  stack: { base: string[]; learning: string[] };
  projects: { id: string; title: string; status: string; description: string; url: string }[];
  // Ids de las secciones de la página y alias en el otro idioma (about → sobre-mi, etc.).
  sections: string[];
  sectionAliases: Record<string, string>;
  homeId: string;
}

type Line = string | { text: string; href: string };

const COMMANDS = [
  "help",
  "whoami",
  "ls",
  "cat",
  "cd",
  "stack",
  "cv",
  "contacto",
  "contact",
  "pill",
  "matrix",
  "theme",
  "clear",
  "history",
  "date",
  "echo",
  "sudo",
  "exit",
];

export function initTerminal(root: HTMLElement, data: TerminalData): void {
  const form = root.querySelector("form");
  const input = root.querySelector("input");
  const output = root.querySelector<HTMLElement>("[data-terminal-output]");
  if (!form || !input || !output) return;

  const t = data.strings;
  const history: string[] = [];
  let historyIndex = 0;

  const print = (lines: Line[], className = "text-muted") => {
    for (const line of lines) {
      const item = document.createElement("li");
      item.className = className;
      if (typeof line === "string") {
        item.textContent = line;
      } else {
        const link = document.createElement("a");
        link.href = line.href;
        link.textContent = line.text;
        link.className = "term-select -mx-1 px-1 text-accent";
        if (line.href.startsWith("http")) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        item.append(link);
      }
      output.append(item);
    }
    output.scrollTop = output.scrollHeight;
  };

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const run = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [command = "", ...args] = trimmed.split(/\s+/);
    const arg = args.join(" ");

    switch (command) {
      case "help":
        print(t.help);
        return;
      case "whoami":
        print([`${data.name} · ${data.role}`]);
        print(data.about.map((row) => `${row.key.padEnd(12)} ${row.value}`));
        return;
      case "ls":
        print(
          data.projects.map(
            (project) => `${project.id.padEnd(18)} [${project.status}]`,
          ),
        );
        return;
      case "cat": {
        if (!arg) return print([t.catUsage]);
        if (arg === "cv" || arg === "curriculum.pdf") return run("cv");
        const project = data.projects.find((p) => p.id === arg);
        if (!project) {
          return print([fill(t.catMissing, { arg })]);
        }
        print([
          `${project.title}: ${project.description}`,
          {
            text: fill(t.openProject, { path: project.url }),
            href: project.url,
          },
        ]);
        return;
      }
      case "stack":
        print([`${t.stackBase}${data.stack.base.join(" · ")}`]);
        print([`${t.stackLearning}${data.stack.learning.join(" · ")}`]);
        return;
      case "cd": {
        const typed = arg.replace(/^~?\/?/, "").replace(/\/$/, "");
        if (!typed) {
          goTo(data.homeId);
          return;
        }
        const target = data.sectionAliases[typed] ?? typed;
        if (!data.sections.includes(target)) {
          return print([fill(t.cdMissing, { arg })]);
        }
        goTo(target);
        return;
      }
      case "cv":
        if (!data.cvUrl) return print([t.cvNone]);
        print([{ text: t.cvOpen, href: data.cvUrl }]);
        window.open(data.cvUrl, "_blank", "noopener");
        return;
      case "contacto":
      case "contact":
        print([
          { text: data.email, href: `mailto:${data.email}` },
          { text: "github", href: data.github },
          { text: "linkedin", href: data.linkedin },
        ]);
        return;
      case "pill":
      case "pildora":
      case "morpheus":
        print([t.pillOpening], "text-accent");
        openPillModal();
        return;
      case "matrix":
        print([t.matrixOn], "text-accent");
        applyTheme("matrix");
        return;
      case "theme": {
        if (!arg) {
          const current = getSavedTheme() ?? t.themeNone;
          print([fill(t.themeCurrent, { current })]);
          return;
        }
        if (arg === "matrix" || arg === "abyss") {
          applyTheme(arg);
          print([fill(t.themeChanged, { theme: arg })], "text-accent");
        } else {
          print([fill(t.themeUnknown, { arg })]);
        }
        return;
      }
      case "clear":
        output.replaceChildren();
        return;
      case "history":
        print(history.map((entry, index) => `${String(index + 1).padStart(3)}  ${entry}`));
        return;
      case "date":
        print([new Date().toLocaleString(t.dateLocale)]);
        return;
      case "echo":
        print([arg]);
        return;
      // Easter eggs
      case "sudo":
        print(
          [fill(t.sudo, { user: data.name.split(" ")[0]?.toLowerCase() ?? "" })],
          "text-accent",
        );
        return;
      case "rm":
        print([t.rm], "text-accent");
        return;
      case "exit":
        print([t.exit], "text-accent");
        return;
      case "vim":
      case "nano":
        print([t.vim], "text-accent");
        return;
      default:
        print([fill(t.notFound, { command })]);
    }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value;
    print([`$ ${value}`], "text-foreground");
    if (value.trim()) history.push(value.trim());
    historyIndex = history.length;
    input.value = "";
    run(value.toLowerCase());
  });

  // Flechas para el historial y Tab para autocompletar, como en una terminal de verdad.
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && history.length) {
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] ?? "";
    } else if (event.key === "ArrowDown" && history.length) {
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] ?? "";
    } else if (event.key === "Tab" && input.value.trim()) {
      const [command = "", ...rest] = input.value.trimStart().split(/\s+/);
      const options = rest.length
        ? (command === "cat" ? data.projects.map((p) => p.id) : command === "cd" ? data.sections : [])
            .filter((option) => option.startsWith(rest.join(" ")))
            .map((option) => `${command} ${option}`)
        : COMMANDS.filter((option) => option.startsWith(command));
      if (options.length === 1) {
        event.preventDefault();
        input.value = `${options[0]} `;
      }
    }
  });

  // Clic en cualquier parte de la terminal: el cursor va al campo de texto.
  root.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLAnchorElement)) input.focus({ preventScroll: true });
  });
}
