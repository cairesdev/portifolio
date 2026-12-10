import type { Metadata } from "next";
import { common } from "@/content/common";
import { htmlLang, locales, type Locale } from "@/i18n/config";

/** Título, descrição e versões nos outros idiomas de uma página. `path` começa com "/" ou é vazio. */
export function pageMetadata(lang: Locale, path: string, title?: string, description?: string): Metadata {
  const { meta } = common[lang];

  return {
    ...(title ? { title } : {}),
    description: description ?? meta.description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: {
        ...Object.fromEntries(locales.map((locale) => [htmlLang[locale], `/${locale}${path}`])),
        "x-default": `/pt${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "cairesdev",
      title: title ? `${title} · cairesdev` : meta.title,
      description: description ?? meta.description,
      url: `/${lang}${path}`,
      locale: htmlLang[lang],
      // Definir `openGraph` substitui a imagem do arquivo opengraph-image, então ela é citada aqui.
      images: [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: meta.title }],
    },
  };
}
