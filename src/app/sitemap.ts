import type { MetadataRoute } from "next";
import { caseSlugs } from "@/content/cases";
import { htmlLang, locales } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

const paths = [
  "",
  "/projetos",
  `/projetos/${caseSlugs.gestao}`,
  `/projetos/${caseSlugs.portals}`,
  "/sobre",
  "/trajetoria",
  "/mentoria",
  "/contato",
  "/links",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${SITE_URL}/${l}${path}`])),
      },
    })),
  );
}
