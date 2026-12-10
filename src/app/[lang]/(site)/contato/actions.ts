"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { toSubject, type ContactState, type ContactValues } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

// Limite por IP em memória. Na Cloudflare cada instância conta à parte, então é só uma primeira barreira.
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  if (attempts.size > 5000) attempts.clear();
  attempts.set(ip, [...recent, now]);
  return false;
}

const field = (form: FormData, name: string, max: number) =>
  String(form.get(name) ?? "")
    .trim()
    .slice(0, max);

export async function sendMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  const values: ContactValues = {
    // Sem quebras de linha: o nome entra em cabeçalhos do e-mail.
    name: field(form, "name", 80).replace(/[\r\n]+/g, " "),
    email: field(form, "email", 120),
    subject: toSubject(form.get("subject")),
    message: field(form, "message", 4000),
  };
  const fail = (code: Extract<ContactState, { status: "error" }>["code"]): ContactState => ({
    status: "error",
    code,
    values,
  });

  // Campo invisível: pessoas não preenchem, robôs sim.
  if (field(form, "website", 200)) return fail("failed");

  if (
    values.name.length < 2 ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(values.email) ||
    values.message.length < 10
  ) {
    return fail("invalid");
  }

  // Cabeçalho preenchido pela Cloudflare com o IP do visitante.
  const ip = (await headers()).get("cf-connecting-ip") ?? "local";
  if (isRateLimited(ip)) return fail("rate");

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    console.error("Contato: defina SMTP_HOST, SMTP_USER, SMTP_PASS e CONTACT_TO.");
    return fail("unavailable");
  }

  try {
    const port = Number(SMTP_PORT) || 587;
    await nodemailer
      .createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } })
      .sendMail({
        from: { name: "Site cairesdev", address: SMTP_USER },
        to: CONTACT_TO,
        replyTo: { name: values.name, address: values.email },
        subject: `[site · ${values.subject}] ${values.name}`,
        text: `${values.message}\n\n${values.name} <${values.email}>`,
      });
  } catch (error) {
    console.error("Contato: falha no envio", error instanceof Error ? error.message : error);
    return fail("failed");
  }

  return { status: "success" };
}
