import Image from "next/image";
import { notFound } from "next/navigation";
import seals from "@/assets/seals.svg";
import { CaseCard } from "@/components/case-card";
import { FinalCtas } from "@/components/final-ctas";
import { Hero } from "@/components/hero";
import { LayerExplorer } from "@/components/layer-explorer";
import { ButtonLink, SectionTitle } from "@/components/ui";
import { career } from "@/content/career";
import { home } from "@/content/home";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, "");
}

const section = "shell flex flex-col gap-10 py-16 md:py-28";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = home[lang];

  return (
    <>
      <Hero lang={lang} />

      <section className="bg-surface">
        <ul className="shell grid gap-8 py-10 md:grid-cols-3 md:gap-12">
          {t.highlights.map((item, index) => (
            <li key={item.title} className="reveal flex flex-col gap-2">
              <p className="flex items-center gap-3 text-2xl font-medium leading-normal">
                {index === 2 && <Image src={seals} alt="" width={40} height={16} />}
                {item.title}
              </p>
              <p className="text-[15px] leading-normal text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={section}>
        <SectionTitle kicker={t.layers.kicker} title={t.layers.title} />
        <LayerExplorer copy={t.layers} casesHref={`/${lang}/projetos`} />
      </section>

      <section className={section}>
        <SectionTitle kicker={t.cases.kicker} title={t.cases.title} />
        <div className="grid gap-6 lg:grid-cols-2">
          <CaseCard lang={lang} kind="gestao" />
          <CaseCard lang={lang} kind="portals" />
        </div>
      </section>

      <section className={section}>
        <SectionTitle kicker={t.process.kicker} title={t.process.title} />
        <ol className="grid gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {t.process.steps.map((step, index) => (
            <li
              key={step.name}
              className={`reveal flex flex-col gap-3 border-t-[3px] pt-5 ${index === 0 ? "border-ember" : "border-surface"}`}
            >
              <span className="font-mono text-[13px] leading-normal text-ember">0{index + 1}</span>
              <h3 className="text-2xl font-medium leading-normal">{step.name}</h3>
              <p className="text-[15px] leading-normal text-mist">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={section}>
        <SectionTitle kicker={t.career.kicker} title={t.career.title} />
        <ol>
          {career[lang].experience.map((item) => (
            <li
              key={item.period}
              className="reveal flex flex-col gap-2 border-t border-surface py-7 md:flex-row md:items-baseline md:gap-8"
            >
              <p className="font-mono text-[13px] leading-normal text-ash md:w-60 md:shrink-0">{item.period}</p>
              <div className="flex flex-col gap-1">
                <h3 className="text-[22px] font-medium leading-normal md:text-[28px]">{item.role}</h3>
                <p className="text-[15px] leading-normal text-mist">{item.org}</p>
              </div>
            </li>
          ))}
        </ol>
        <div>
          <ButtonLink href={`/${lang}/trajetoria`} variant="secondary">
            {t.career.action}
          </ButtonLink>
        </div>
      </section>

      <FinalCtas lang={lang} />
    </>
  );
}
