// Sitemap generado al compilar: la home y una página por proyecto, en español e inglés,
// con enlaces `hreflang` entre versiones. Sin dependencias extra.
import type { APIRoute } from "astro";
import { projectIds } from "@/data/projects";
import { homePath, languages, projectPath } from "@/i18n";

export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  // Cada grupo es la misma página en todos los idiomas.
  const groups = [
    (lang: (typeof languages)[number]) => homePath(lang),
    ...projectIds.map(
      (id) => (lang: (typeof languages)[number]) => projectPath(lang, id),
    ),
  ];
  const urls = groups
    .flatMap((pathFor) =>
      languages.map((lang) => {
        const alternates = languages
          .map(
            (other) =>
              `<xhtml:link rel="alternate" hreflang="${other}" href="${absolute(pathFor(other))}"/>`,
          )
          .join("");
        return `  <url><loc>${absolute(pathFor(lang))}</loc>${alternates}</url>`;
      }),
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
