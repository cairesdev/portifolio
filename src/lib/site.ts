import { existsSync } from "node:fs";
import { join } from "node:path";

export const SITE_URL = "https://cairesdev.cloud";

export const social = [
  { name: "GitHub", href: "https://github.com/cairesdev" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/cairesdev" },
  { name: "Instagram", href: "https://www.instagram.com/cairesdev" },
] as const;

/**
 * O botão "Baixar currículo" só aparece quando existe public/curriculo.pdf.
 * Use uma versão sem telefone, e-mail e endereço: o arquivo fica público.
 */
export const resumeHref: string | null = existsSync(join(process.cwd(), "public", "curriculo.pdf"))
  ? "/curriculo.pdf"
  : null;
