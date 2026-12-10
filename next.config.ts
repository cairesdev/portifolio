import type { NextConfig } from "next";
import { LOCALE_COOKIE, defaultLocale, locales, type Locale } from "./src/i18n/config";

/**
 * Endereços sem idioma (ex.: /sobre) vão para a versão do idioma do visitante:
 * a que ele escolheu antes (cookie), senão a do navegador, senão português.
 * Ficam de fora os arquivos do Next e qualquer caminho com extensão (imagens, PDF, robots).
 */
function localeRedirects() {
  const sources = [
    { source: "/", path: "" },
    { source: `/:path((?!(?:${locales.join("|")})(?:/|$)|_next/)[^.]+)`, path: "/:path" },
  ];

  // Primeiro idioma do Accept-Language que o site tem: pula os que não são nenhum dos outros dois.
  const browserPrefers = (locale: Locale) => {
    const others = locales.filter((other) => other !== locale).join("|");
    return `(?:(?!\\s*(?:${others}))[^,]*,)*\\s*${locale}.*`;
  };

  const rules = [
    ...locales.map((locale) => ({
      locale,
      has: [{ type: "cookie" as const, key: LOCALE_COOKIE, value: locale }],
    })),
    ...locales
      .filter((locale) => locale !== defaultLocale)
      .map((locale) => ({
        locale,
        has: [{ type: "header" as const, key: "accept-language", value: browserPrefers(locale) }],
      })),
    { locale: defaultLocale, has: undefined },
  ];

  return rules.flatMap(({ locale, has }) =>
    sources.map(({ source, path }) => ({
      source,
      ...(has ? { has } : {}),
      destination: `/${locale}${path}`,
      permanent: false,
    })),
  );
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Com a raiz em [lang], o 404 de endereços inexistentes precisa de um documento próprio.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return localeRedirects();
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
