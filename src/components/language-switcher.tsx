"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";

function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;samesite=lax`;
}

export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <ul aria-label={label} className="flex items-center px-2 font-mono text-xs text-ash">
      {locales.map((locale, index) => (
        <li key={locale} className="flex items-center">
          {index > 0 && <span aria-hidden>&nbsp;·&nbsp;</span>}
          <Link
            href={rest ? `/${locale}/${rest}` : `/${locale}`}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === lang ? "true" : undefined}
            onClick={() => remember(locale)}
            className={`py-2 uppercase transition-colors ${locale === lang ? "text-ember" : "hover:text-paper"}`}
          >
            {locale}
          </Link>
        </li>
      ))}
    </ul>
  );
}
