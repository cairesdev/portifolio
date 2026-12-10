import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { common } from "@/content/common";
import { hasLocale } from "@/i18n/config";

export default async function SiteLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-lg bg-ember px-4 py-2 text-carbon focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {common[lang].nav.skip}
      </a>
      <Header lang={lang} />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <Footer lang={lang} />
    </>
  );
}
