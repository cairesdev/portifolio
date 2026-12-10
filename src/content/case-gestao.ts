import type { Locale } from "@/i18n/config";

const pt = {
  kicker: "{ case · modernização de legado }",
  title: "Gestão 360",
  intro:
    "Um cliente tinha um sistema legado e queria algo novo. Modernizei de ponta a ponta: gestão sem papel, em módulos.",
  facts: [
    { label: "papel", value: "Planejamento, design, desenvolvimento, produção e manutenção" },
    { label: "vínculo", value: "Freelancer" },
    { label: "período", value: "Desde março de 2026" },
    { label: "stack", value: "Next.js, Express com TypeScript, PostgreSQL, MinIO" },
  ],
  startTitle: "O ponto de partida",
  problems: [
    { title: "Tecnologia ultrapassada", text: "Difícil de manter e de evoluir." },
    { title: "Lento e instável", text: "Falhas e demora no uso diário." },
  ],
  decisionTitle: "A decisão",
  decision: "Modernizar de verdade: um sistema novo, organizado em módulos, no lugar de remendar o antigo.",
  deliveryTitle: "O que foi entregue",
  deliveries: [
    { title: "8 módulos", text: "Gestão sem papel para prefeituras." },
    { title: "Conferência por QR", text: "Qualquer documento pode ser verificado." },
    { title: "Dados isolados", text: "Cada prefeitura vê somente o que é seu." },
    { title: "Auditoria", text: "Registro do que foi feito e por quem." },
  ],
  compareTitle: "Antes e depois",
  before: "antes",
  after: "depois",
  comparison: [
    ["Tecnologia ultrapassada", "Next.js, TypeScript e PostgreSQL"],
    ["Difícil de evoluir", "Organizado em módulos"],
    ["Lento e instável", "Mais rápido e estável"],
  ],
  next: "próximo case",
};

export type GestaoContent = typeof pt;

const en: GestaoContent = {
  kicker: "{ case · legacy modernization }",
  title: "Gestão 360",
  intro:
    "A client had a legacy system and wanted something new. I modernized it end to end: paperless management, in modules.",
  facts: [
    { label: "role", value: "Planning, design, development, production and maintenance" },
    { label: "engagement", value: "Freelance" },
    { label: "period", value: "Since March 2026" },
    { label: "stack", value: "Next.js, Express with TypeScript, PostgreSQL, MinIO" },
  ],
  startTitle: "Where it started",
  problems: [
    { title: "Outdated technology", text: "Hard to maintain and to evolve." },
    { title: "Slow and unstable", text: "Failures and delays in daily use." },
  ],
  decisionTitle: "The decision",
  decision: "Modernize for real: a new system, organized in modules, instead of patching the old one.",
  deliveryTitle: "What was delivered",
  deliveries: [
    { title: "8 modules", text: "Paperless management for city halls." },
    { title: "QR verification", text: "Any document can be checked." },
    { title: "Isolated data", text: "Each city hall sees only what belongs to it." },
    { title: "Audit trail", text: "A record of what was done and by whom." },
  ],
  compareTitle: "Before and after",
  before: "before",
  after: "after",
  comparison: [
    ["Outdated technology", "Next.js, TypeScript and PostgreSQL"],
    ["Hard to evolve", "Organized in modules"],
    ["Slow and unstable", "Faster and stable"],
  ],
  next: "next case",
};

const es: GestaoContent = {
  kicker: "{ caso · modernización de sistema heredado }",
  title: "Gestão 360",
  intro:
    "Un cliente tenía un sistema heredado y quería algo nuevo. Lo modernicé de punta a punta: gestión sin papel, en módulos.",
  facts: [
    { label: "rol", value: "Planificación, diseño, desarrollo, producción y mantenimiento" },
    { label: "vínculo", value: "Freelancer" },
    { label: "período", value: "Desde marzo de 2026" },
    { label: "stack", value: "Next.js, Express con TypeScript, PostgreSQL, MinIO" },
  ],
  startTitle: "El punto de partida",
  problems: [
    { title: "Tecnología desactualizada", text: "Difícil de mantener y de hacer evolucionar." },
    { title: "Lento e inestable", text: "Fallas y demoras en el uso diario." },
  ],
  decisionTitle: "La decisión",
  decision: "Modernizar de verdad: un sistema nuevo, organizado en módulos, en lugar de parchar el antiguo.",
  deliveryTitle: "Lo que se entregó",
  deliveries: [
    { title: "8 módulos", text: "Gestión sin papel para alcaldías." },
    { title: "Verificación por QR", text: "Cualquier documento puede comprobarse." },
    { title: "Datos aislados", text: "Cada alcaldía ve solo lo suyo." },
    { title: "Auditoría", text: "Registro de lo que se hizo y quién lo hizo." },
  ],
  compareTitle: "Antes y después",
  before: "antes",
  after: "después",
  comparison: [
    ["Tecnología desactualizada", "Next.js, TypeScript y PostgreSQL"],
    ["Difícil de evolucionar", "Organizado en módulos"],
    ["Lento e inestable", "Más rápido y estable"],
  ],
  next: "siguiente caso",
};

export const gestao: Record<Locale, GestaoContent> = { pt, en, es };
