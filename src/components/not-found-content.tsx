"use client";

import { useSyncExternalStore } from "react";
import { common } from "@/content/common";
import { defaultLocale, hasLocale, htmlLang, type Locale } from "@/i18n/config";

const subscribe = () => () => {};

function fromUrl(): Locale {
  const segment = window.location.pathname.split("/")[1] ?? "";
  return hasLocale(segment) ? segment : defaultLocale;
}

/** Página 404: fora das rotas não há parâmetro de idioma, então ele vem da URL. */
export function NotFoundContent() {
  const lang = useSyncExternalStore(subscribe, fromUrl, () => defaultLocale);
  const t = common[lang].notFound;

  return (
    <main lang={htmlLang[lang]} className="shell flex flex-1 flex-col items-start justify-center gap-4 py-24">
      <p className="font-mono text-[13px] text-ember">{"{ 404 }"}</p>
      <h1 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[72px]">{t.title}</h1>
      <p className="text-xl leading-normal text-mist">{t.text}</p>
      <a href={`/${lang}`} className="rounded-full bg-ember px-7 py-[15px] font-semibold text-carbon hover:bg-paper">
        {t.action}
      </a>
    </main>
  );
}
