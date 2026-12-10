import type { Locale } from "@/i18n/config";

const pt = {
  kicker: "{ mentoria e aulas }",
  title: "Aprender fazendo, com projeto de verdade",
  intro: "Levo a vivência de mercado para a conversa: conceito explicado e aplicado na prática.",
  action: "Conversar sobre mentoria",
  offersTitle: "Como posso ajudar",
  offers: [
    {
      kicker: "individual ou em equipe",
      title: "Mentoria para devs",
      text: "Arquitetura, boas práticas e versionamento aplicados ao seu projeto.",
    },
    { kicker: "cursos e turmas", title: "Aulas", text: "Aulas práticas, próximas da realidade profissional." },
    {
      kicker: "eventos e instituições",
      title: "Palestras",
      text: "Conversas sobre arquitetura, DevOps e carreira.",
    },
  ],
  doingTitle: "O que já faço",
  doing: [
    { title: "Mentoria técnica da equipe", text: "Desde 2025, na WorkCenter." },
    { title: "Boas práticas em projetos reais", text: "Programação, arquitetura e versionamento." },
    { title: "Documentação técnica", text: "Processos e procedimentos para apoiar a equipe." },
    { title: "Liderança técnica", text: "Acompanhamento da evolução de cada pessoa." },
  ],
  topicsTitle: "Temas que ensino",
  topics: [
    "lógica e algoritmos",
    "estruturas de dados",
    "html e css",
    "javascript",
    "typescript",
    "react",
    "next.js",
    "node.js",
    "apis rest",
    "postgresql",
    "git",
    "linux",
    "docker",
    "devops",
    "métodos ágeis",
    "gestão de projetos",
  ],
};

export type MentoringContent = typeof pt;

const shared = pt.topics.slice(2, 14);

const en: MentoringContent = {
  kicker: "{ mentoring and classes }",
  title: "Learning by doing, on a real project",
  intro: "I bring industry experience into the conversation: concepts explained and applied in practice.",
  action: "Talk about mentoring",
  offersTitle: "How I can help",
  offers: [
    {
      kicker: "one-on-one or teams",
      title: "Mentoring for developers",
      text: "Architecture, good practices and version control applied to your project.",
    },
    { kicker: "courses and cohorts", title: "Classes", text: "Hands-on classes, close to professional reality." },
    { kicker: "events and institutions", title: "Talks", text: "Talks about architecture, DevOps and careers." },
  ],
  doingTitle: "What I already do",
  doing: [
    { title: "Technical mentoring of the team", text: "Since 2025, at WorkCenter." },
    { title: "Good practices on real projects", text: "Programming, architecture and version control." },
    { title: "Technical documentation", text: "Processes and procedures to support the team." },
    { title: "Technical leadership", text: "Following each person's growth." },
  ],
  topicsTitle: "Topics I teach",
  topics: ["logic and algorithms", "data structures", ...shared, "agile methods", "project management"],
};

const es: MentoringContent = {
  kicker: "{ mentoría y clases }",
  title: "Aprender haciendo, con un proyecto de verdad",
  intro: "Llevo la experiencia del mercado a la conversación: concepto explicado y aplicado en la práctica.",
  action: "Hablar sobre mentoría",
  offersTitle: "Cómo puedo ayudar",
  offers: [
    {
      kicker: "individual o en equipo",
      title: "Mentoría para devs",
      text: "Arquitectura, buenas prácticas y control de versiones aplicados a tu proyecto.",
    },
    { kicker: "cursos y grupos", title: "Clases", text: "Clases prácticas, cercanas a la realidad profesional." },
    {
      kicker: "eventos e instituciones",
      title: "Charlas",
      text: "Conversaciones sobre arquitectura, DevOps y carrera.",
    },
  ],
  doingTitle: "Lo que ya hago",
  doing: [
    { title: "Mentoría técnica del equipo", text: "Desde 2025, en WorkCenter." },
    { title: "Buenas prácticas en proyectos reales", text: "Programación, arquitectura y control de versiones." },
    { title: "Documentación técnica", text: "Procesos y procedimientos para apoyar al equipo." },
    { title: "Liderazgo técnico", text: "Acompañamiento de la evolución de cada persona." },
  ],
  topicsTitle: "Temas que enseño",
  topics: ["lógica y algoritmos", "estructuras de datos", ...shared, "métodos ágiles", "gestión de proyectos"],
};

export const mentoring: Record<Locale, MentoringContent> = { pt, en, es };
