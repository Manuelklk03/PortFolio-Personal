// Datos estructurados (schema.org) para buscadores. Solo hechos ya publicados en la web:
// no se añaden fechas, métricas ni valoraciones. La URL base sale de `site` (astro.config.mjs).
import { profile, profileText } from "@/data/profile";
import { techStack } from "@/data/tech";
import type { Project } from "@/data/projects";
import { getUi, homePath, projectPath, type Lang } from "@/i18n";

const url = (path: string, site: URL | undefined) =>
  site ? new URL(path, site).href : undefined;

export function personSchema(site: URL | undefined, lang: Lang) {
  return {
    "@type": "Person",
    name: profile.name,
    jobTitle: profileText[lang].role,
    url: url(homePath(lang), site),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Valencia",
      addressCountry: "ES",
    },
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: techStack.base,
  };
}

// Home: una página de perfil cuya entidad principal es la persona.
export function profilePageSchema(site: URL | undefined, lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang,
    mainEntity: personSchema(site, lang),
  };
}

// Página de proyecto: migas de pan y el proyecto (código si hay repositorio, obra si no).
export function projectSchema(
  project: Project,
  site: URL | undefined,
  lang: Lang,
) {
  const t = getUi(lang);
  const pageUrl = url(projectPath(lang, project.id), site);
  const author = {
    "@type": "Person",
    name: profile.name,
    url: url(homePath(lang), site),
  };
  const shared = {
    name: project.title,
    description: project.description,
    inLanguage: lang,
    url: pageUrl,
    keywords: project.technologies.join(", "),
    author,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.nav.homeAria.split(",")[0],
            item: url(homePath(lang), site),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.nav.projects,
            item: url(homePath(lang, t.ids.projects), site),
          },
          { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
        ],
      },
      project.repo
        ? {
            "@type": "SoftwareSourceCode",
            ...shared,
            codeRepository: project.repo,
          }
        : {
            "@type": "CreativeWork",
            ...shared,
            sameAs: project.demo ? [project.demo] : undefined,
          },
    ],
  };
}
