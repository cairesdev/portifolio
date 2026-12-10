import Image from "next/image";
import { notFound } from "next/navigation";
import sealDiamond from "@/assets/seal-diamond.svg";
import sealGold from "@/assets/seal-gold.svg";
import sealSilver from "@/assets/seal-silver.svg";
import { Cover, Facts, NextCase, PointCards } from "@/components/case-parts";
import { FinalCtas } from "@/components/final-ctas";
import { Block, PageHeader } from "@/components/page-header";
import { portals, radarHref } from "@/content/case-portals";
import { caseSlugs, caseSummaries } from "@/content/cases";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/projetos/portais-de-transparencia">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = portals[lang];
  return pageMetadata(lang, `/projetos/${caseSlugs.portals}`, t.title, t.intro);
}

export default async function PortalsCasePage({
  params,
}: PageProps<"/[lang]/projetos/portais-de-transparencia">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = portals[lang];
  const seals = [
    { name: t.seals.diamond, icon: sealDiamond, border: "border-ember" },
    { name: t.seals.gold, icon: sealGold, border: "border-paper" },
    { name: t.seals.silver, icon: sealSilver, border: "border-ash" },
  ];

  return (
    <>
      <PageHeader kicker={t.kicker} title={t.title} intro={t.intro} />
      <Cover kind="portals" />
      <Facts items={t.facts} />

      <Block title={t.challengeTitle}>
        <p className="text-xl leading-normal text-mist md:text-2xl">{t.challenge}</p>
      </Block>

      <Block title={t.systemTitle}>
        <PointCards items={t.points} />
      </Block>

      <Block title={t.partTitle}>
        <p className="text-lg leading-normal text-mist md:text-xl">{t.part}</p>
      </Block>

      <div className="bg-surface">
        <Block title={t.awardsTitle}>
          <p className="leading-normal text-mist">{t.awards}</p>
          <ul className="flex flex-wrap gap-3">
            {seals.map((seal) => (
              <li
                key={seal.name}
                className={`reveal flex items-center gap-2.5 rounded-full border bg-carbon px-[18px] py-3 text-[15px] font-medium leading-normal ${seal.border}`}
              >
                <Image src={seal.icon} alt="" width={14} height={18} />
                {seal.name}
              </li>
            ))}
          </ul>
          <a
            href={radarHref}
            target="_blank"
            rel="noreferrer"
            className="self-start text-[15px] font-medium leading-normal text-ember hover:text-paper"
          >
            {t.radar}
          </a>
        </Block>
      </div>

      <NextCase
        href={`/${lang}/projetos/${caseSlugs.gestao}`}
        label={t.next}
        title={caseSummaries[lang].gestao.title}
      />
      <FinalCtas lang={lang} />
    </>
  );
}
