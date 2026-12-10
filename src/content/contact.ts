import type { Locale } from "@/i18n/config";

const pt = {
  kicker: "{ contato }",
  title: "Vamos conversar",
  intro: "Projeto, vaga ou mentoria: escreva e eu respondo.",
  name: "Nome",
  namePlaceholder: "Como posso te chamar",
  email: "E-mail",
  emailPlaceholder: "voce@exemplo.com",
  subject: "Assunto",
  subjects: { project: "Projeto", job: "Vaga", mentoring: "Mentoria" },
  message: "Mensagem",
  messagePlaceholder: "Conte o que você precisa",
  send: "Enviar mensagem",
  sending: "Enviando...",
  privacy: "Seus dados são usados só para responder a esta mensagem.",
  success: "Mensagem enviada. Obrigado, respondo em breve.",
  errors: {
    invalid: "Confira o nome, o e-mail e a mensagem (pelo menos 10 caracteres).",
    rate: "Muitas tentativas seguidas. Espere alguns minutos e tente de novo.",
    unavailable: "O formulário está indisponível no momento. Fale comigo pelo LinkedIn.",
    failed: "Não consegui enviar. Tente de novo ou fale comigo pelo LinkedIn.",
  },
};

export type ContactContent = typeof pt;

const en: ContactContent = {
  kicker: "{ contact }",
  title: "Let's talk",
  intro: "A project, a role or mentoring: write and I'll reply.",
  name: "Name",
  namePlaceholder: "What should I call you",
  email: "Email",
  emailPlaceholder: "you@example.com",
  subject: "Subject",
  subjects: { project: "Project", job: "Job", mentoring: "Mentoring" },
  message: "Message",
  messagePlaceholder: "Tell me what you need",
  send: "Send message",
  sending: "Sending...",
  privacy: "Your data is used only to reply to this message.",
  success: "Message sent. Thank you, I'll reply soon.",
  errors: {
    invalid: "Check your name, email and message (at least 10 characters).",
    rate: "Too many attempts in a row. Wait a few minutes and try again.",
    unavailable: "The form is unavailable right now. Reach me on LinkedIn.",
    failed: "I couldn't send it. Try again or reach me on LinkedIn.",
  },
};

const es: ContactContent = {
  kicker: "{ contacto }",
  title: "Hablemos",
  intro: "Proyecto, vacante o mentoría: escribe y te respondo.",
  name: "Nombre",
  namePlaceholder: "Cómo te llamo",
  email: "Correo",
  emailPlaceholder: "tu@ejemplo.com",
  subject: "Asunto",
  subjects: { project: "Proyecto", job: "Vacante", mentoring: "Mentoría" },
  message: "Mensaje",
  messagePlaceholder: "Cuéntame qué necesitas",
  send: "Enviar mensaje",
  sending: "Enviando...",
  privacy: "Tus datos se usan solo para responder a este mensaje.",
  success: "Mensaje enviado. Gracias, te respondo pronto.",
  errors: {
    invalid: "Revisa el nombre, el correo y el mensaje (al menos 10 caracteres).",
    rate: "Demasiados intentos seguidos. Espera unos minutos y vuelve a intentarlo.",
    unavailable: "El formulario no está disponible ahora. Escríbeme por LinkedIn.",
    failed: "No pude enviarlo. Inténtalo de nuevo o escríbeme por LinkedIn.",
  },
};

export const contact: Record<Locale, ContactContent> = { pt, en, es };
