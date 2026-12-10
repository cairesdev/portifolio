import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import logo from "@/assets/logo.svg";
import { SectionShapes } from "@/components/shapes";
import { common } from "@/content/common";
import { home } from "@/content/home";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { resumeHref, social } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/links">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, "/links", "Links", home[lang].hero.headline);
}

export default async function LinksPage({ params }: PageProps<"/[lang]/links">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = common[lang];

  const links = [
    { label: "Portfólio", href: `/${lang}`, highlight: true },
    { label: t.nav.projects, href: `/${lang}/projetos` },
    ...[social[1], social[0], social[2]].map((item) => ({ label: item.name, href: item.href })),
    ...(resumeHref ? [{ label: t.resume, href: resumeHref }] : []),
    { label: t.nav.talk, href: `/${lang}/contato` },
  ];

  return (
    <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col">
      <div className="relative flex flex-col items-center gap-3 overflow-hidden px-6 py-12 text-center">
        <SectionShapes id="links" />
        <div className="assemble relative flex size-28 items-center justify-center rounded-full border border-ember bg-surface">
          <Image src={logo} alt="" width={64} height={64} loading="eager" />
        </div>
        <h1 className="relative text-[28px] font-semibold leading-normal">
          cairesdev<span className="cursor">_</span>
        </h1>
        <p className="relative text-[15px] leading-normal text-mist">{home[lang].hero.headline}</p>
      </div>

      <nav className="flex flex-col gap-3 px-6 py-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rise flex justify-between rounded-2xl px-5 py-[18px] font-medium leading-normal transition-transform hover:-translate-y-0.5 ${
              link.highlight ? "bg-ember text-carbon" : "bg-surface"
            }`}
          >
            {link.label}
            <span aria-hidden className={link.highlight ? undefined : "text-ember"}>
              →
            </span>
          </Link>
        ))}
      </nav>

      <p className="px-6 py-10 text-center font-mono text-xs leading-normal text-mist">{t.availability}</p>
    </main>
  );
}
