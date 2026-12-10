import Image from "next/image";
import { notFound } from "next/navigation";
import iconBike from "@/assets/icon-bike.svg";
import iconCooking from "@/assets/icon-cooking.svg";
import logo from "@/assets/logo.svg";
import { FinalCtas } from "@/components/final-ctas";
import { Block, PageHeader } from "@/components/page-header";
import { about } from "@/content/about";
import { career } from "@/content/career";
import { common } from "@/content/common";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/sobre">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, "/sobre", common[lang].nav.about, about[lang].intro);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/sobre">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = about[lang];
  const hobbies = [
    { ...t.hobbies.bike, icon: iconBike },
    { ...t.hobbies.cooking, icon: iconCooking },
  ];

  return (
    <>
      <PageHeader kicker={t.kicker} title={t.title} intro={t.intro} />

      <section className="shell grid gap-12 py-12 md:py-[72px] lg:grid-cols-[520px_1fr]">
        <div className="reveal flex flex-col items-start gap-7 self-start rounded-3xl bg-surface p-8 md:p-10">
          <Image src={logo} alt="" width={56} height={56} />
          <dl aria-label={t.factsLabel} className="flex flex-col gap-7 leading-normal">
            {t.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="font-mono text-xs text-ember">{fact.label}</dt>
                <dd className="text-xl font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-col gap-5 text-lg leading-normal text-mist md:text-[22px]">
          {t.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <Block title={t.studiesTitle}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {t.topics.map((topic) => (
            <li key={topic.title} className="reveal flex flex-col gap-2.5 rounded-[20px] bg-surface p-7 leading-normal">
              <h3 className="text-[22px] font-medium">{topic.title}</h3>
              <ul className="text-[15px] text-mist">
                {topic.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <ul>
          {career[lang].education.map((item) => (
            <li
              key={item.name}
              className="flex flex-col gap-1 border-t border-surface py-[22px] leading-normal md:flex-row md:items-baseline md:gap-8"
            >
              <p className="flex-1 text-lg font-medium md:text-xl">{item.name}</p>
              <p className="flex-1 text-[15px] text-mist">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t.principlesTitle}>
        <ul className="grid gap-5 md:grid-cols-3">
          {t.principles.map((item, index) => (
            <li key={item.title} className="reveal flex flex-col gap-2.5 rounded-[20px] bg-surface p-7 leading-normal">
              <span className="font-mono text-xs text-ember">0{index + 1}</span>
              <h3 className="text-[22px] font-medium">{item.title}</h3>
              <p className="text-[15px] text-mist">{item.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t.hobbiesTitle}>
        <ul className="grid gap-6 md:grid-cols-2">
          {hobbies.map((hobby) => (
            <li key={hobby.title} className="reveal flex flex-col items-start gap-3.5 rounded-[20px] bg-surface p-8 leading-normal">
              <Image src={hobby.icon} alt="" width={48} height={48} />
              <h3 className="text-2xl font-medium">{hobby.title}</h3>
              <p className="text-[15px] text-mist">{hobby.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <FinalCtas lang={lang} />
    </>
  );
}
