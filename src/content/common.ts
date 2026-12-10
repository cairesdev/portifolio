import type { Locale } from "@/i18n/config";

const pt = {
  nav: {
    projects: "Projetos",
    about: "Sobre",
    career: "Trajetória",
    mentoring: "Mentoria",
    contact: "Contato",
    talk: "Falar comigo",
    menu: "Menu",
    close: "Fechar",
    language: "Idioma",
    home: "Início",
    skip: "Pular para o conteúdo",
  },
  commands: {
    title: "Menu de comandos",
    placeholder: "Para onde você quer ir?",
    empty: "Nada encontrado.",
  },
  availability: "remoto · disponível para viagens",
  resume: "Baixar currículo",
  seeCase: "Ver case →",
  clients: {
    kicker: "{ para clientes }",
    title: "Tem um sistema para tirar do papel?",
    action: "Pedir uma conversa",
  },
  recruiters: {
    kicker: "{ para recrutadores }",
    title: "Procurando um arquiteto de software?",
    action: "Ver LinkedIn",
  },
  motion: { pause: "|| pausar animações", resume: "> retomar animações" },
  notFound: {
    title: "Essa página saiu do desenho",
    text: "O endereço não existe ou mudou de lugar.",
    action: "Voltar ao início",
  },
  meta: {
    title: "cairesdev · Arquitetura que sai do papel",
    description:
      "Portfólio de João Silva Caires, arquiteto de soluções e líder de tecnologia. Do banco de dados ao deploy.",
  },
};

export type CommonContent = typeof pt;

const en: CommonContent = {
  nav: {
    projects: "Projects",
    about: "About",
    career: "Career",
    mentoring: "Mentoring",
    contact: "Contact",
    talk: "Let's talk",
    menu: "Menu",
    close: "Close",
    language: "Language",
    home: "Home",
    skip: "Skip to content",
  },
  commands: {
    title: "Command menu",
    placeholder: "Where do you want to go?",
    empty: "Nothing found.",
  },
  availability: "remote · available to travel",
  resume: "Download résumé",
  seeCase: "See case →",
  clients: {
    kicker: "{ for clients }",
    title: "Have a system that needs to leave the drawing board?",
    action: "Request a conversation",
  },
  recruiters: {
    kicker: "{ for recruiters }",
    title: "Looking for a software architect?",
    action: "See my LinkedIn",
  },
  motion: { pause: "|| pause animations", resume: "> resume animations" },
  notFound: {
    title: "This page is off the blueprint",
    text: "The address does not exist or has moved.",
    action: "Back to home",
  },
  meta: {
    title: "cairesdev · Architecture that ships",
    description:
      "Portfolio of João Silva Caires, solutions architect and technology lead. From database to deploy.",
  },
};

const es: CommonContent = {
  nav: {
    projects: "Proyectos",
    about: "Sobre mí",
    career: "Trayectoria",
    mentoring: "Mentoría",
    contact: "Contacto",
    talk: "Hablemos",
    menu: "Menú",
    close: "Cerrar",
    language: "Idioma",
    home: "Inicio",
    skip: "Saltar al contenido",
  },
  commands: {
    title: "Menú de comandos",
    placeholder: "¿A dónde quieres ir?",
    empty: "No se encontró nada.",
  },
  availability: "remoto · disponible para viajar",
  resume: "Descargar currículum",
  seeCase: "Ver caso →",
  clients: {
    kicker: "{ para clientes }",
    title: "¿Tienes un sistema que sacar del papel?",
    action: "Pedir una conversación",
  },
  recruiters: {
    kicker: "{ para reclutadores }",
    title: "¿Buscas un arquitecto de software?",
    action: "Ver LinkedIn",
  },
  motion: { pause: "|| pausar animaciones", resume: "> reanudar animaciones" },
  notFound: {
    title: "Esta página se salió del plano",
    text: "La dirección no existe o cambió de lugar.",
    action: "Volver al inicio",
  },
  meta: {
    title: "cairesdev · Arquitectura que se hace realidad",
    description:
      "Portafolio de João Silva Caires, arquitecto de soluciones y líder de tecnología. De la base de datos al deploy.",
  },
};

export const common: Record<Locale, CommonContent> = { pt, en, es };
