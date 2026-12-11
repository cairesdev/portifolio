import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, hasLocale, matchLocale } from "@/i18n/config";

/** Endereços sem idioma (ex.: /sobre) vão para a versão do idioma do visitante. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (hasLocale(pathname.split("/")[1] ?? "")) return;

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale =
    saved && hasLocale(saved) ? saved : matchLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Ignora arquivos internos do Next e qualquer caminho com extensão (imagens, PDF, robots).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
