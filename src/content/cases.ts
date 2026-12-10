import type { Locale } from "@/i18n/config";

export const caseSlugs = {
  gestao: "gestao-360",
  portals: "portais-de-transparencia",
} as const;

export type CaseKey = keyof typeof caseSlugs;

export type CaseSummary = {
  kicker: string;
  title: string;
  text: string;
  tags: readonly string[];
};

const pt: Record<CaseKey, CaseSummary> = {
  gestao: {
    kicker: "modernização de legado · desde mar/2026",
    title: "Gestão 360",
    text: "O cliente tinha um sistema legado e queria algo novo. Modernizei de ponta a ponta: gestão sem papel, em módulos.",
    tags: ["next.js", "node", "postgresql"],
  },
  portals: {
    kicker: "liderança técnica · workcenter",
    title: "Portais de transparência",
    text: "API e painel que atendem várias entidades na mesma base, com integração a um sistema legado.",
    tags: ["node", "postgresql", "rabbitmq"],
  },
};

const en: Record<CaseKey, CaseSummary> = {
  gestao: {
    kicker: "legacy modernization · since Mar 2026",
    title: "Gestão 360",
    text: "The client had a legacy system and wanted something new. I modernized it end to end: paperless management, in modules.",
    tags: pt.gestao.tags,
  },
  portals: {
    kicker: "technical leadership · workcenter",
    title: "Transparency portals",
    text: "API and admin panel serving several public entities on one codebase, integrated with a legacy system.",
    tags: pt.portals.tags,
  },
};

const es: Record<CaseKey, CaseSummary> = {
  gestao: {
    kicker: "modernización de sistema heredado · desde mar 2026",
    title: "Gestão 360",
    text: "El cliente tenía un sistema heredado y quería algo nuevo. Lo modernicé de punta a punta: gestión sin papel, en módulos.",
    tags: pt.gestao.tags,
  },
  portals: {
    kicker: "liderazgo técnico · workcenter",
    title: "Portales de transparencia",
    text: "API y panel que atienden a varias entidades sobre la misma base, con integración a un sistema heredado.",
    tags: pt.portals.tags,
  },
};

export const caseSummaries: Record<Locale, Record<CaseKey, CaseSummary>> = { pt, en, es };
