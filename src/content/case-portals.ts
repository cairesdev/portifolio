import type { Locale } from "@/i18n/config";

/** Consulta pública dos selos do PNTP. */
export const radarHref = "https://radardatransparencia.atricon.org.br/";

const pt = {
  kicker: "{ case · liderança técnica }",
  title: "Portais de transparência",
  intro:
    "API e painel que atendem câmaras e prefeituras na mesma base, com integração a um sistema legado.",
  facts: [
    { label: "meu papel", value: "Liderança técnica da equipe" },
    { label: "onde", value: "WorkCenter Consultoria" },
    { label: "tipo", value: "API e painel para várias entidades" },
    { label: "stack", value: "Node.js, Express, PostgreSQL, Firebird, Redis, RabbitMQ, MinIO, Next.js" },
  ],
  challengeTitle: "O desafio",
  challenge:
    "Atender muitas entidades na mesma plataforma, com os dados de cada uma separados e conversando com um sistema que já existia.",
  systemTitle: "Como o sistema responde",
  points: [
    { title: "Multi-entidade", text: "Várias entidades na mesma base." },
    { title: "Integração", text: "Convivência com o sistema legado." },
    { title: "Mensageria e cache", text: "Tarefas em fila e consultas mais leves." },
    { title: "Painel", text: "Administração do conteúdo publicado." },
  ],
  partTitle: "Minha participação",
  part: "Liderei a equipe de desenvolvimento e inovação, da ideia de migrar o sistema legado até a produção. Juntos cuidamos de arquitetura, código, tratamento e migração de dados, segurança, servidores e design, e as decisões técnicas passavam pela minha aprovação.",
  awardsTitle: "Portais premiados",
  awards:
    "Liderança técnica da equipe em portais premiados no Programa Nacional de Transparência Pública, da Atricon, com o TCE-MA.",
  seals: { diamond: "Diamante", gold: "Ouro", silver: "Prata" },
  radar: "Conferir no Radar da Transparência →",
  next: "próximo case",
};

export type PortalsContent = typeof pt;

const en: PortalsContent = {
  kicker: "{ case · technical leadership }",
  title: "Transparency portals",
  intro:
    "API and admin panel serving city councils and city halls on one codebase, integrated with a legacy system.",
  facts: [
    { label: "my role", value: "Technical lead of the team" },
    { label: "where", value: "WorkCenter Consultoria" },
    { label: "type", value: "API and panel for several public entities" },
    { label: "stack", value: "Node.js, Express, PostgreSQL, Firebird, Redis, RabbitMQ, MinIO, Next.js" },
  ],
  challengeTitle: "The challenge",
  challenge:
    "Serve many public entities on the same platform, keeping each one's data separate and talking to a system that already existed.",
  systemTitle: "How the system answers",
  points: [
    { title: "Multi-entity", text: "Several entities on the same base." },
    { title: "Integration", text: "Living alongside the legacy system." },
    { title: "Messaging and cache", text: "Queued tasks and lighter queries." },
    { title: "Admin panel", text: "Management of the published content." },
  ],
  partTitle: "My part",
  part: "I led the development and innovation team, from the idea of migrating the legacy system to production. Together we handled architecture, code, data cleanup and migration, security, servers and design, and technical decisions went through my approval.",
  awardsTitle: "Awarded portals",
  awards:
    "Technical leadership of the team behind portals awarded in the National Public Transparency Program (PNTP), run by Atricon with TCE-MA.",
  seals: { diamond: "Diamond", gold: "Gold", silver: "Silver" },
  radar: "Check on the Transparency Radar →",
  next: "next case",
};

const es: PortalsContent = {
  kicker: "{ caso · liderazgo técnico }",
  title: "Portales de transparencia",
  intro:
    "API y panel que atienden a concejos y alcaldías sobre la misma base, con integración a un sistema heredado.",
  facts: [
    { label: "mi rol", value: "Liderazgo técnico del equipo" },
    { label: "dónde", value: "WorkCenter Consultoria" },
    { label: "tipo", value: "API y panel para varias entidades" },
    { label: "stack", value: "Node.js, Express, PostgreSQL, Firebird, Redis, RabbitMQ, MinIO, Next.js" },
  ],
  challengeTitle: "El desafío",
  challenge:
    "Atender a muchas entidades en la misma plataforma, con los datos de cada una separados y conversando con un sistema que ya existía.",
  systemTitle: "Cómo responde el sistema",
  points: [
    { title: "Multientidad", text: "Varias entidades en la misma base." },
    { title: "Integración", text: "Convivencia con el sistema heredado." },
    { title: "Mensajería y caché", text: "Tareas en cola y consultas más ligeras." },
    { title: "Panel", text: "Administración del contenido publicado." },
  ],
  partTitle: "Mi participación",
  part: "Lideré el equipo de desarrollo e innovación, desde la idea de migrar el sistema heredado hasta producción. Juntos nos ocupamos de arquitectura, código, tratamiento y migración de datos, seguridad, servidores y diseño, y las decisiones técnicas pasaban por mi aprobación.",
  awardsTitle: "Portales premiados",
  awards:
    "Liderazgo técnico del equipo en portales premiados en el Programa Nacional de Transparencia Pública (PNTP), de Atricon, con el TCE-MA.",
  seals: { diamond: "Diamante", gold: "Oro", silver: "Plata" },
  radar: "Comprobar en el Radar de la Transparencia →",
  next: "siguiente caso",
};

export const portals: Record<Locale, PortalsContent> = { pt, en, es };
