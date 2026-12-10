import { notFound } from "next/navigation";
import { Cover, Facts, NextCase, PointCards } from "@/components/case-parts";
import { FinalCtas } from "@/components/final-ctas";
import { Block, PageHeader } from "@/components/page-header";
import { gestao } from "@/content/case-gestao";
import { caseSlugs, caseSummaries } from "@/content/cases";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/projetos/gestao-360">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = gestao[lang];
  return pageMetadata(lang, `/projetos/${caseSlugs.gestao}`, t.title, t.intro);
}

export default async function GestaoCasePage({ params }: PageProps<"/[lang]/projetos/gestao-360">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = gestao[lang];

  return (
    <>
      <PageHeader kicker={t.kicker} title={t.title} intro={t.intro} />
      <Cover kind="gestao" />
      <Facts items={t.facts} />

      <Block title={t.startTitle}>
        <PointCards items={t.problems} numbered />
      </Block>

      <Block title={t.decisionTitle}>
        <p className="text-xl leading-normal text-mist md:text-2xl">{t.decision}</p>
      </Block>

      <Block title={t.deliveryTitle}>
        <PointCards items={t.deliveries} />
      </Block>

      <Block title={t.compareTitle}>
        <table className="w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-[20px] border border-surface text-left leading-normal">
          <thead className="bg-surface font-mono text-xs">
            <tr>
              <th scope="col" className="px-5 py-5 font-normal text-ash md:px-8">
                {t.before}
              </th>
              <th scope="col" className="px-5 py-5 font-normal text-ember md:px-8">
                {t.after}
              </th>
            </tr>
          </thead>
          <tbody className="text-[15px] md:text-[17px]">
            {t.comparison.map(([before, after]) => (
              <tr key={before}>
                <td className="px-5 py-5 align-top text-mist md:px-8">{before}</td>
                <td className="px-5 py-5 align-top font-medium md:px-8">{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Block>

      <NextCase
        href={`/${lang}/projetos/${caseSlugs.portals}`}
        label={t.next}
        title={caseSummaries[lang].portals.title}
      />
      <FinalCtas lang={lang} />
    </>
  );
}
