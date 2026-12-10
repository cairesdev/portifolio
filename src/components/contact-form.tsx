"use client";

import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { sendMessage } from "@/app/[lang]/(site)/contato/actions";
import type { ContactContent } from "@/content/contact";
import { subjects, toSubject, type ContactState, type Subject } from "@/lib/contact";
import { buttonClass } from "./ui";

const input =
  "w-full rounded-xl border border-ash bg-carbon px-4 py-3.5 text-[15px] leading-normal placeholder:text-ash focus:border-ember";
const label = "text-sm font-medium leading-normal";

export function ContactForm({ copy, initialSubject = "project" }: { copy: ContactContent; initialSubject?: Subject }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });
  const values = state.status === "error" ? state.values : undefined;
  const subject = values?.subject ?? initialSubject;

  return (
    <form action={action} className="flex flex-col items-start gap-5 rounded-3xl bg-surface p-6 md:p-10">
      <label className="flex w-full flex-col gap-2">
        <span className={label}>{copy.name}</span>
        <input
          name="name"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          placeholder={copy.namePlaceholder}
          defaultValue={values?.name}
          className={input}
        />
      </label>

      <label className="flex w-full flex-col gap-2">
        <span className={label}>{copy.email}</span>
        <input
          type="email"
          name="email"
          required
          maxLength={120}
          autoComplete="email"
          placeholder={copy.emailPlaceholder}
          defaultValue={values?.email}
          className={input}
        />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className={`mb-2 ${label}`}>{copy.subject}</legend>
        <div className="flex flex-wrap gap-2">
          {subjects.map((option) => (
            <label key={option} className="cursor-pointer">
              <input
                type="radio"
                name="subject"
                value={option}
                defaultChecked={option === subject}
                className="peer sr-only"
              />
              <span className="block rounded-full border border-ash px-4 py-[9px] text-sm font-medium leading-normal peer-checked:border-ember peer-checked:bg-ember peer-checked:text-carbon peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ember">
                {copy.subjects[option]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex w-full flex-col gap-2">
        <span className={label}>{copy.message}</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          placeholder={copy.messagePlaceholder}
          defaultValue={values?.message}
          className={`h-[140px] resize-y ${input}`}
        />
      </label>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <button type="submit" disabled={pending} className={`cursor-pointer disabled:opacity-60 ${buttonClass("primary")}`}>
        {pending ? copy.sending : copy.send}
      </button>

      <p aria-live="polite" className="text-sm leading-normal">
        {state.status === "success" && <span className="text-paper">{copy.success}</span>}
        {state.status === "error" && <span className="text-ember">{copy.errors[state.code]}</span>}
      </p>

      <p className="text-[13px] leading-normal text-mist">{copy.privacy}</p>
    </form>
  );
}

/** Lê ?assunto= da URL (usado pelo botão da página de mentoria). Precisa de <Suspense>. */
export function ContactFormFromUrl({ copy }: { copy: ContactContent }) {
  const subject = toSubject(useSearchParams().get("assunto"));
  return <ContactForm key={subject} copy={copy} initialSubject={subject} />;
}
