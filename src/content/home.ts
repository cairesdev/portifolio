import type { Locale } from "@/i18n/config";

const pt = {
  hero: {
    headline: "Arquitetura que sai do papel.",
    intro: "Sou João, arquiteto de software. Desenho e coloco em produção, do banco ao deploy.",
    projects: "Ver projetos",
    stack: "{ typescript · node · postgresql · docker }",
  },
  highlights: [
    { title: "Desde 2021", text: "Do código à arquitetura, com sistemas em produção." },
    { title: "Gestão 360", text: "Do legado ao novo: o sistema de um cliente, salvo e modernizado." },
    { title: "Selos no PNTP", text: "Liderança técnica em portais premiados com Diamante, Ouro e Prata." },
  ],
  layers: {
    kicker: "{ arquitetura viva }",
    title: "Escolha uma camada do sistema",
    labels: { what: "o que faço", tools: "com o quê", where: "onde apliquei" },
    cases: "Ver cases →",
    items: [
      {
        key: "interface",
        name: "Interface",
        tech: "Next.js · React",
        what: "Telas rápidas, acessíveis e responsivas, do wireframe à publicação.",
        tools: "Next.js, React, TypeScript, HTML5 e CSS3.",
        where: "Gestão 360 e painel dos portais.",
      },
      {
        key: "api",
        name: "API",
        tech: "Node.js · Express",
        what: "Padrões de integração, APIs e serviços, autenticação e segurança.",
        tools: "Node.js, Express, TypeScript e APIs REST.",
        where: "Gestão 360 e portais de transparência.",
      },
      {
        key: "data",
        name: "Dados",
        tech: "PostgreSQL · NoSQL",
        what: "Modelagem, integrações, migração de legado e streaming de dados.",
        tools: "PostgreSQL, Firebird, NoSQL e Redis.",
        where: "Gestão 360 e portais de transparência.",
      },
      {
        key: "infra",
        name: "Infra",
        tech: "Docker · Linux · AWS",
        what: "Containers, automação de deploy, proxy reverso e virtualização.",
        tools: "Docker, Linux, AWS (EC2, S3), VMware e Proxmox.",
        where: "Ambientes on-premise e em nuvem.",
      },
    ],
  },
  cases: { kicker: "{ cases }", title: "Trabalhos em destaque" },
  process: {
    kicker: "{ como trabalho }",
    title: "Da conversa à produção",
    steps: [
      { name: "Entender", text: "Converso com quem usa e defino o que precisa ser resolvido." },
      { name: "Desenhar", text: "Arquitetura, dados e telas antes do código." },
      { name: "Construir", text: "Entregas curtas, com segurança desde o início." },
      { name: "Operar", text: "Deploy, acompanhamento e manutenção." },
    ],
  },
  career: {
    kicker: "{ trajetória }",
    title: "Desde 2021 entregando software",
    action: "Ver trajetória completa",
  },
};

export type HomeContent = typeof pt;

const en: HomeContent = {
  hero: {
    headline: "Architecture that ships.",
    intro: "I'm João, a software architect. I design it and take it to production, from database to deploy.",
    projects: "See projects",
    stack: pt.hero.stack,
  },
  highlights: [
    { title: "Since 2021", text: "From code to architecture, with systems in production." },
    { title: "Gestão 360", text: "From legacy to new: a client's system, rescued and modernized." },
    { title: "PNTP seals", text: "Technical leadership on portals awarded Diamond, Gold and Silver." },
  ],
  layers: {
    kicker: "{ living architecture }",
    title: "Pick a layer of the system",
    labels: { what: "what I do", tools: "with what", where: "where I applied it" },
    cases: "See cases →",
    items: [
      {
        key: "interface",
        name: "Interface",
        tech: "Next.js · React",
        what: "Fast, accessible and responsive screens, from wireframe to release.",
        tools: "Next.js, React, TypeScript, HTML5 and CSS3.",
        where: "Gestão 360 and the portals' admin panel.",
      },
      {
        key: "api",
        name: "API",
        tech: "Node.js · Express",
        what: "Integration patterns, APIs and services, authentication and security.",
        tools: "Node.js, Express, TypeScript and REST APIs.",
        where: "Gestão 360 and transparency portals.",
      },
      {
        key: "data",
        name: "Data",
        tech: "PostgreSQL · NoSQL",
        what: "Modeling, integrations, legacy migration and data streaming.",
        tools: "PostgreSQL, Firebird, NoSQL and Redis.",
        where: "Gestão 360 and transparency portals.",
      },
      {
        key: "infra",
        name: "Infra",
        tech: "Docker · Linux · AWS",
        what: "Containers, deployment automation, reverse proxy and virtualization.",
        tools: "Docker, Linux, AWS (EC2, S3), VMware and Proxmox.",
        where: "On-premise and cloud environments.",
      },
    ],
  },
  cases: { kicker: "{ cases }", title: "Featured work" },
  process: {
    kicker: "{ how I work }",
    title: "From conversation to production",
    steps: [
      { name: "Understand", text: "I talk to the people who use it and define what must be solved." },
      { name: "Design", text: "Architecture, data and screens before code." },
      { name: "Build", text: "Short deliveries, with security from the start." },
      { name: "Operate", text: "Deploy, monitoring and maintenance." },
    ],
  },
  career: { kicker: "{ career }", title: "Shipping software since 2021", action: "See my full career" },
};

const es: HomeContent = {
  hero: {
    headline: "Arquitectura que se hace realidad.",
    intro: "Soy João, arquitecto de software. Diseño y pongo en producción, de la base de datos al deploy.",
    projects: "Ver proyectos",
    stack: pt.hero.stack,
  },
  highlights: [
    { title: "Desde 2021", text: "Del código a la arquitectura, con sistemas en producción." },
    { title: "Gestão 360", text: "De lo heredado a lo nuevo: el sistema de un cliente, rescatado y modernizado." },
    { title: "Sellos del PNTP", text: "Liderazgo técnico en portales premiados con Diamante, Oro y Plata." },
  ],
  layers: {
    kicker: "{ arquitectura viva }",
    title: "Elige una capa del sistema",
    labels: { what: "qué hago", tools: "con qué", where: "dónde lo apliqué" },
    cases: "Ver casos →",
    items: [
      {
        key: "interface",
        name: "Interfaz",
        tech: "Next.js · React",
        what: "Pantallas rápidas, accesibles y adaptables, del wireframe a la publicación.",
        tools: "Next.js, React, TypeScript, HTML5 y CSS3.",
        where: "Gestão 360 y el panel de los portales.",
      },
      {
        key: "api",
        name: "API",
        tech: "Node.js · Express",
        what: "Patrones de integración, APIs y servicios, autenticación y seguridad.",
        tools: "Node.js, Express, TypeScript y APIs REST.",
        where: "Gestão 360 y portales de transparencia.",
      },
      {
        key: "data",
        name: "Datos",
        tech: "PostgreSQL · NoSQL",
        what: "Modelado, integraciones, migración de sistemas heredados y streaming de datos.",
        tools: "PostgreSQL, Firebird, NoSQL y Redis.",
        where: "Gestão 360 y portales de transparencia.",
      },
      {
        key: "infra",
        name: "Infra",
        tech: "Docker · Linux · AWS",
        what: "Contenedores, automatización de deploy, proxy inverso y virtualización.",
        tools: "Docker, Linux, AWS (EC2, S3), VMware y Proxmox.",
        where: "Entornos on-premise y en la nube.",
      },
    ],
  },
  cases: { kicker: "{ casos }", title: "Trabajos destacados" },
  process: {
    kicker: "{ cómo trabajo }",
    title: "De la conversación a producción",
    steps: [
      { name: "Entender", text: "Hablo con quienes lo usan y defino qué hay que resolver." },
      { name: "Diseñar", text: "Arquitectura, datos y pantallas antes del código." },
      { name: "Construir", text: "Entregas cortas, con seguridad desde el inicio." },
      { name: "Operar", text: "Deploy, seguimiento y mantenimiento." },
    ],
  },
  career: {
    kicker: "{ trayectoria }",
    title: "Entregando software desde 2021",
    action: "Ver trayectoria completa",
  },
};

export const home: Record<Locale, HomeContent> = { pt, en, es };
