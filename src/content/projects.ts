import type { Locale } from "@/i18n/config";

export const repositories = ["local-flix", "web-vitrine", "portal-cairesdev", "views-wordpress-grapql-plugin"];

const pt = {
  kicker: "{ projetos }",
  title: "Sistemas que saíram do papel",
  intro:
    "Modernização de sistemas e liderança técnica em equipe. Cada case conta o problema, a decisão e o que foi entregue.",
  filters: { label: "Filtrar projetos", all: "Todos", modernization: "Modernização", team: "Em equipe" },
  githubTitle: "No GitHub",
  openRepo: "Abrir repositório →",
};

export type ProjectsContent = typeof pt;

const en: ProjectsContent = {
  kicker: "{ projects }",
  title: "Systems that made it to production",
  intro: "System modernization and technical leadership. Each case covers the problem, the decision and what was delivered.",
  filters: { label: "Filter projects", all: "All", modernization: "Modernization", team: "Team work" },
  githubTitle: "On GitHub",
  openRepo: "Open repository →",
};

const es: ProjectsContent = {
  kicker: "{ proyectos }",
  title: "Sistemas que se hicieron realidad",
  intro:
    "Modernización de sistemas y liderazgo técnico en equipo. Cada caso cuenta el problema, la decisión y lo que se entregó.",
  filters: { label: "Filtrar proyectos", all: "Todos", modernization: "Modernización", team: "En equipo" },
  githubTitle: "En GitHub",
  openRepo: "Abrir repositorio →",
};

export const projects: Record<Locale, ProjectsContent> = { pt, en, es };
