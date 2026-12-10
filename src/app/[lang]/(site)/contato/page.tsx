import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactForm, ContactFormFromUrl } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { common } from "@/content/common";
import { contact } from "@/content/contact";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { social } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contato">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, "/contato", common[lang].nav.contact, contact[lang].intro);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contato">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = contact[lang];
  const handles: Record<string, string> = {
    LinkedIn: "/in/cairesdev",
    GitHub: "/cairesdev",
    Instagram: "@cairesdev",
  };

  return (
    <>
      <PageHeader kicker={t.kicker} title={t.title} intro={t.intro} />

      <div className="shell grid gap-8 py-12 md:py-[72px] lg:grid-cols-[1fr_380px] lg:gap-16">
        <Suspense fallback={<ContactForm copy={t} />}>
          <ContactFormFromUrl copy={t} />
        </Suspense>

        <div className="flex flex-col gap-3 leading-normal">
          {[social[1], social[0], social[2]].map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col gap-1.5 rounded-2xl border border-surface p-6 transition-colors hover:border-ember"
            >
              <span className="text-xl font-medium">{item.name} →</span>
              <span className="font-mono text-[13px] text-ember">{handles[item.name]}</span>
            </a>
          ))}
          <p className="font-mono text-[13px] text-mist">{common[lang].availability}</p>
        </div>
      </div>
    </>
  );
}
