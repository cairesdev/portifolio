import type { Locale } from "@/i18n/config";

const pt = {
  kicker: "{ trajetória }",
  title: "Desde 2021 entregando software",
  intro: "Do primeiro cliente como freelancer à arquitetura de soluções.",
  experienceTitle: "Experiência",
  experience: [
    {
      period: "mar/2026 · atual",
      org: "Freelancer",
      role: "Modernização do Gestão 360",
      text: "Sistema legado de um cliente: planejamento, design, desenvolvimento, produção e manutenção.",
      tags: ["next.js", "node", "postgresql"],
    },
    {
      period: "fev/2025 · atual",
      org: "WorkCenter Consultoria",
      role: "Arquiteto de Soluções e Líder de Tecnologia",
      text: "Arquitetura, APIs, segurança, infraestrutura on-premise e em nuvem e mentoria da equipe.",
      tags: ["arquitetura", "segurança", "devops", "mentoria"],
    },
    {
      period: "ago/2023 · fev/2025",
      org: "WorkCenter Consultoria",
      role: "Engenheiro de Software",
      text: "Desenvolvimento full stack, DevOps, experiência de uso, acessibilidade e liderança do setor de TI.",
      tags: ["full stack", "acessibilidade", "liderança"],
    },
    {
      period: "fev/2021 · ago/2023",
      org: "Freelancer",
      role: "Engenheiro de Software",
      text: "Aplicações web para diferentes clientes, dos requisitos à publicação.",
      tags: ["requisitos", "desenvolvimento", "deploy"],
    },
  ],
  skillsTitle: "Skills",
  skills: [
    {
      name: "Arquitetura",
      text: "Soluções e software, microsserviços, arquitetura limpa, multi-tenant, integração, segurança e autenticação",
    },
    { name: "Front-end", text: "TypeScript, JavaScript, React, Next.js, HTML5, CSS3, design responsivo" },
    { name: "Back-end", text: "Node.js, Express, APIs REST, mensageria com RabbitMQ" },
    {
      name: "Dados",
      text: "PostgreSQL, Firebird, NoSQL, Redis, modelagem, integrações e streaming de dados",
    },
    {
      name: "Infra e DevOps",
      text: "Docker, CI/CD, Git, Linux, proxy reverso, virtualização (VMware, Proxmox), AWS (EC2, S3), MinIO, on-premise e nuvem",
    },
    { name: "Gestão e ensino", text: "Liderança técnica, mentoria, métodos ágeis, gestão de projetos" },
    { name: "Idiomas", text: "Português (nativo), inglês técnico" },
  ],
  educationTitle: "Formação e certificações",
  education: [
    { name: "Pós-graduação em Arquitetura de Software", detail: "UNOPAR · 2025" },
    { name: "Tecnólogo em Análise e Desenvolvimento de Sistemas", detail: "Estácio · 2023" },
    { name: "Data Streaming Engineer", detail: "Certificação" },
    { name: "Fundamentos do Gerenciamento de Projetos", detail: "Certificação" },
    { name: "Gestão de Projetos", detail: "Coursera · 2023" },
    { name: "Inglês Técnico e Gestão de Pessoas", detail: "UEMA · 2020" },
  ],
};

export type CareerContent = typeof pt;

const en: CareerContent = {
  kicker: "{ career }",
  title: "Shipping software since 2021",
  intro: "From the first freelance client to solutions architecture.",
  experienceTitle: "Experience",
  experience: [
    {
      period: "Mar 2026 · present",
      org: "Freelancer",
      role: "Gestão 360 modernization",
      text: "A client's legacy system: planning, design, development, production and maintenance.",
      tags: ["next.js", "node", "postgresql"],
    },
    {
      period: "Feb 2025 · present",
      org: "WorkCenter Consultoria",
      role: "Solutions Architect and Technology Lead",
      text: "Architecture, APIs, security, on-premise and cloud infrastructure, and team mentoring.",
      tags: ["architecture", "security", "devops", "mentoring"],
    },
    {
      period: "Aug 2023 · Feb 2025",
      org: "WorkCenter Consultoria",
      role: "Software Engineer",
      text: "Full stack development, DevOps, user experience, accessibility and IT team leadership.",
      tags: ["full stack", "accessibility", "leadership"],
    },
    {
      period: "Feb 2021 · Aug 2023",
      org: "Freelancer",
      role: "Software Engineer",
      text: "Web applications for different clients, from requirements to release.",
      tags: ["requirements", "development", "deploy"],
    },
  ],
  skillsTitle: "Skills",
  skills: [
    {
      name: "Architecture",
      text: "Solutions and software, microservices, clean architecture, multi-tenant, integration, security and authentication",
    },
    { name: "Front-end", text: "TypeScript, JavaScript, React, Next.js, HTML5, CSS3, responsive design" },
    { name: "Back-end", text: "Node.js, Express, REST APIs, messaging with RabbitMQ" },
    { name: "Data", text: "PostgreSQL, Firebird, NoSQL, Redis, modeling, integrations and data streaming" },
    {
      name: "Infra and DevOps",
      text: "Docker, CI/CD, Git, Linux, reverse proxy, virtualization (VMware, Proxmox), AWS (EC2, S3), MinIO, on-premise and cloud",
    },
    { name: "Management and teaching", text: "Technical leadership, mentoring, agile methods, project management" },
    { name: "Languages", text: "Portuguese (native), technical English" },
  ],
  educationTitle: "Education and certifications",
  education: [
    { name: "Postgraduate degree in Software Architecture", detail: "UNOPAR · 2025" },
    { name: "Associate degree in Systems Analysis and Development", detail: "Estácio · 2023" },
    { name: "Data Streaming Engineer", detail: "Certification" },
    { name: "Project Management Fundamentals", detail: "Certification" },
    { name: "Project Management", detail: "Coursera · 2023" },
    { name: "Technical English and People Management", detail: "UEMA · 2020" },
  ],
};

const es: CareerContent = {
  kicker: "{ trayectoria }",
  title: "Entregando software desde 2021",
  intro: "Del primer cliente como freelancer a la arquitectura de soluciones.",
  experienceTitle: "Experiencia",
  experience: [
    {
      period: "mar 2026 · actual",
      org: "Freelancer",
      role: "Modernización de Gestão 360",
      text: "Sistema heredado de un cliente: planificación, diseño, desarrollo, producción y mantenimiento.",
      tags: ["next.js", "node", "postgresql"],
    },
    {
      period: "feb 2025 · actual",
      org: "WorkCenter Consultoria",
      role: "Arquitecto de Soluciones y Líder de Tecnología",
      text: "Arquitectura, APIs, seguridad, infraestructura on-premise y en la nube y mentoría del equipo.",
      tags: ["arquitectura", "seguridad", "devops", "mentoría"],
    },
    {
      period: "ago 2023 · feb 2025",
      org: "WorkCenter Consultoria",
      role: "Ingeniero de Software",
      text: "Desarrollo full stack, DevOps, experiencia de uso, accesibilidad y liderazgo del área de TI.",
      tags: ["full stack", "accesibilidad", "liderazgo"],
    },
    {
      period: "feb 2021 · ago 2023",
      org: "Freelancer",
      role: "Ingeniero de Software",
      text: "Aplicaciones web para distintos clientes, de los requisitos a la publicación.",
      tags: ["requisitos", "desarrollo", "deploy"],
    },
  ],
  skillsTitle: "Skills",
  skills: [
    {
      name: "Arquitectura",
      text: "Soluciones y software, microservicios, arquitectura limpia, multi-tenant, integración, seguridad y autenticación",
    },
    { name: "Front-end", text: "TypeScript, JavaScript, React, Next.js, HTML5, CSS3, diseño adaptable" },
    { name: "Back-end", text: "Node.js, Express, APIs REST, mensajería con RabbitMQ" },
    { name: "Datos", text: "PostgreSQL, Firebird, NoSQL, Redis, modelado, integraciones y streaming de datos" },
    {
      name: "Infra y DevOps",
      text: "Docker, CI/CD, Git, Linux, proxy inverso, virtualización (VMware, Proxmox), AWS (EC2, S3), MinIO, on-premise y nube",
    },
    { name: "Gestión y enseñanza", text: "Liderazgo técnico, mentoría, métodos ágiles, gestión de proyectos" },
    { name: "Idiomas", text: "Portugués (nativo), inglés técnico" },
  ],
  educationTitle: "Formación y certificaciones",
  education: [
    { name: "Posgrado en Arquitectura de Software", detail: "UNOPAR · 2025" },
    { name: "Tecnólogo en Análisis y Desarrollo de Sistemas", detail: "Estácio · 2023" },
    { name: "Data Streaming Engineer", detail: "Certificación" },
    { name: "Fundamentos de la Gestión de Proyectos", detail: "Certificación" },
    { name: "Gestión de Proyectos", detail: "Coursera · 2023" },
    { name: "Inglés Técnico y Gestión de Personas", detail: "UEMA · 2020" },
  ],
};

export const career: Record<Locale, CareerContent> = { pt, en, es };
