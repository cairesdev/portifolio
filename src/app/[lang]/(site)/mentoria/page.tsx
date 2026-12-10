import { notFound } from "next/navigation";
import { Block, PageHeader } from "@/components/page-header";
import { ButtonLink, Tags } from "@/components/ui";
import { common } from "@/content/common";
import { mentoring } from "@/content/mentoring";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/mentoria">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, "/mentoria", common[lang].nav.mentoring, mentoring[lang].intro);
}

export default async function MentoringPage({ params }: PageProps<"/[lang]/mentoria">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = mentoring[lang];

  return (
    <>
      <PageHeader kicker={t.kicker} title={t.title} intro={t.intro}>
        <ButtonLink href={`/${lang}/contato?assunto=mentoring`}>{t.action}</ButtonLink>
      </PageHeader>

      <Block title={t.offersTitle}>
        <ul className="grid gap-5 md:grid-cols-3">
          {t.offers.map((offer) => (
            <li key={offer.title} className="reveal flex flex-col gap-2.5 rounded-[20px] bg-surface p-7 leading-normal">
              <p className="font-mono text-xs text-ember">{offer.kicker}</p>
              <h3 className="text-[22px] font-medium">{offer.title}</h3>
              <p className="text-[15px] text-mist">{offer.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t.doingTitle}>
        <ul>
          {t.doing.map((item) => (
            <li
              key={item.title}
              className="reveal flex flex-col gap-1 border-t border-surface py-[22px] leading-normal md:flex-row md:items-baseline md:gap-8"
            >
              <h3 className="flex-1 text-lg font-medium md:text-xl">{item.title}</h3>
              <p className="flex-1 text-[15px] text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <div className="bg-surface">
        <Block title={t.topicsTitle}>
          <Tags items={t.topics} />
        </Block>
      </div>
    </>
  );
}
