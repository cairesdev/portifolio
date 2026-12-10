import Link from "next/link";
import { common } from "@/content/common";
import type { Locale } from "@/i18n/config";
import { resumeHref, social } from "@/lib/site";
import { CommandMenu } from "./command-menu";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";
import { Brand, buttonClass } from "./ui";

export function Header({ lang }: { lang: Locale }) {
  const t = common[lang];
  const links = [
    { label: t.nav.projects, href: `/${lang}/projetos` },
    { label: t.nav.about, href: `/${lang}/sobre` },
    { label: t.nav.career, href: `/${lang}/trajetoria` },
    { label: t.nav.mentoring, href: `/${lang}/mentoria` },
    { label: t.nav.contact, href: `/${lang}/contato` },
  ];
  const talk = { label: t.nav.talk, href: `/${lang}/contato` };
  const commands = [
    { label: t.nav.home, href: `/${lang}` },
    ...links,
    ...(resumeHref ? [{ label: t.resume, href: resumeHref }] : []),
    ...social.map((item) => ({ label: item.name, href: item.href })),
  ];

  return (
    <header className="shell flex items-center justify-between gap-3 py-5 xl:py-6">
      <Link href={`/${lang}`} aria-label={`cairesdev, ${t.nav.home}`}>
        <Brand cursor />
      </Link>

      <nav className="hidden gap-9 text-[15px] leading-normal text-mist xl:flex">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="transition-colors hover:text-paper">
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-1 xl:gap-3">
        <LanguageSwitcher lang={lang} label={t.nav.language} />
        <div className="hidden xl:block">
          <CommandMenu commands={commands} copy={t.commands} />
        </div>
        <div className="hidden xl:block">
          <Link href={talk.href} className={buttonClass("primary")}>
            {talk.label}
          </Link>
        </div>
        <div className="xl:hidden">
          <MobileMenu links={links} talk={talk} labels={t.nav} />
        </div>
      </div>
    </header>
  );
}
