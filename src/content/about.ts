import type { Locale } from "@/i18n/config";

const pt = {
  kicker: "{ sobre }",
  title: "Quem está por trás do cairesdev",
  intro: "Arquiteto de software que desenha e também coloca em produção. Remoto e disponível para viagens.",
  factsLabel: "Ficha rápida",
  facts: [
    { label: "cargo", value: "Arquiteto de Soluções e Líder de Tecnologia" },
    { label: "experiência", value: "Desde 2021" },
    { label: "formação", value: "Pós em Arquitetura de Software" },
    { label: "disponibilidade", value: "Remoto · disponível para viagens" },
  ],
  story: [
    "Sou João Silva Caires. Comecei em 2021 como freelancer, indo do levantamento de requisitos à publicação.",
    "Em 2023 entrei na WorkCenter como engenheiro de software e, em 2025, passei a arquiteto de soluções e líder de tecnologia: arquitetura, APIs, segurança, infraestrutura e mentoria da equipe.",
    "Em 2026 assumi a modernização do Gestão 360. Gosto de sistema que sai do papel e continua de pé.",
  ],
  studiesTitle: "Pós em Arquitetura de Software",
  topics: [
    {
      title: "Arquitetura e projeto",
      items: ["Arquitetura de software", "Design patterns", "Engenharia de requisitos", "Evolução de software"],
    },
    { title: "APIs e aplicações", items: ["APIs e web services", "Aplicações móveis"] },
    {
      title: "Nuvem e entrega",
      items: ["Arquitetura e infraestrutura em nuvem", "DevOps", "Gerência de configuração"],
    },
    { title: "Dados", items: ["Modelagem e arquitetura de data warehouse"] },
  ],
  principlesTitle: "Como eu decido",
  principles: [
    { title: "Simples primeiro", text: "Resolver com o mínimo de peças que dê conta." },
    { title: "Seguro por padrão", text: "Autenticação, separação de dados e auditoria desde o início." },
    { title: "Quem usa manda", text: "A decisão começa em como a pessoa trabalha." },
  ],
  hobbiesTitle: "Fora do código: trilha e cozinha",
  hobbies: {
    bike: { title: "Trilha de bike", text: "É na trilha que eu saio da tela e volto com a cabeça limpa." },
    cooking: { title: "Cozinha", text: "Testar, ajustar o ponto e servir: um deploy que dá para comer." },
  },
};

export type AboutContent = typeof pt;

const en: AboutContent = {
  kicker: "{ about }",
  title: "The person behind cairesdev",
  intro: "A software architect who designs and also ships to production. Remote and available to travel.",
  factsLabel: "At a glance",
  facts: [
    { label: "role", value: "Solutions Architect and Technology Lead" },
    { label: "experience", value: "Since 2021" },
    { label: "education", value: "Postgraduate degree in Software Architecture" },
    { label: "availability", value: "Remote · available to travel" },
  ],
  story: [
    "I'm João Silva Caires. I started in 2021 as a freelancer, going from requirements gathering to release.",
    "In 2023 I joined WorkCenter as a software engineer and, in 2025, became solutions architect and technology lead: architecture, APIs, security, infrastructure and team mentoring.",
    "In 2026 I took on the Gestão 360 modernization. I like systems that make it off the page and stay standing.",
  ],
  studiesTitle: "Postgraduate studies in Software Architecture",
  topics: [
    {
      title: "Architecture and design",
      items: ["Software architecture", "Design patterns", "Requirements engineering", "Software evolution"],
    },
    { title: "APIs and applications", items: ["APIs and web services", "Mobile applications"] },
    {
      title: "Cloud and delivery",
      items: ["Cloud architecture and infrastructure", "DevOps", "Configuration management"],
    },
    { title: "Data", items: ["Data warehouse modeling and architecture"] },
  ],
  principlesTitle: "How I decide",
  principles: [
    { title: "Simple first", text: "Solve it with the fewest parts that can do the job." },
    { title: "Secure by default", text: "Authentication, data separation and auditing from the start." },
    { title: "The user leads", text: "Decisions start with how the person works." },
  ],
  hobbiesTitle: "Beyond code: trails and cooking",
  hobbies: {
    bike: { title: "Trail biking", text: "On the trail I leave the screen behind and come back with a clear head." },
    cooking: { title: "Cooking", text: "Test, adjust the doneness and serve: a deploy you can eat." },
  },
};

const es: AboutContent = {
  kicker: "{ sobre mí }",
  title: "Quién está detrás de cairesdev",
  intro: "Arquitecto de software que diseña y también pone en producción. Remoto y disponible para viajar.",
  factsLabel: "Ficha rápida",
  facts: [
    { label: "cargo", value: "Arquitecto de Soluciones y Líder de Tecnología" },
    { label: "experiencia", value: "Desde 2021" },
    { label: "formación", value: "Posgrado en Arquitectura de Software" },
    { label: "disponibilidad", value: "Remoto · disponible para viajar" },
  ],
  story: [
    "Soy João Silva Caires. Empecé en 2021 como freelancer, desde el levantamiento de requisitos hasta la publicación.",
    "En 2023 entré en WorkCenter como ingeniero de software y, en 2025, pasé a arquitecto de soluciones y líder de tecnología: arquitectura, APIs, seguridad, infraestructura y mentoría del equipo.",
    "En 2026 asumí la modernización de Gestão 360. Me gustan los sistemas que salen del papel y se mantienen en pie.",
  ],
  studiesTitle: "Posgrado en Arquitectura de Software",
  topics: [
    {
      title: "Arquitectura y diseño",
      items: ["Arquitectura de software", "Patrones de diseño", "Ingeniería de requisitos", "Evolución de software"],
    },
    { title: "APIs y aplicaciones", items: ["APIs y web services", "Aplicaciones móviles"] },
    {
      title: "Nube y entrega",
      items: ["Arquitectura e infraestructura en la nube", "DevOps", "Gestión de la configuración"],
    },
    { title: "Datos", items: ["Modelado y arquitectura de data warehouse"] },
  ],
  principlesTitle: "Cómo decido",
  principles: [
    { title: "Primero lo simple", text: "Resolver con el mínimo de piezas que cumplan." },
    { title: "Seguro por defecto", text: "Autenticación, separación de datos y auditoría desde el inicio." },
    { title: "Manda quien lo usa", text: "La decisión empieza en cómo trabaja la persona." },
  ],
  hobbiesTitle: "Fuera del código: senderos y cocina",
  hobbies: {
    bike: { title: "Ciclismo de montaña", text: "En el sendero salgo de la pantalla y vuelvo con la cabeza despejada." },
    cooking: { title: "Cocina", text: "Probar, ajustar el punto y servir: un deploy que se puede comer." },
  },
};

export const about: Record<Locale, AboutContent> = { pt, en, es };
