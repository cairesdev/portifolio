import { notFound } from "next/navigation";
import { FinalCtas } from "@/components/final-ctas";
import { Block, PageHeader } from "@/components/page-header";
import { ButtonLink, Tags } from "@/components/ui";
import { career } from "@/content/career";
import { common } from "@/content/common";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { resumeHref } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/trajetoria">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, "/trajetoria", common[lang].nav.career, career[lang].intro);
}

export default async function CareerPage({ params }: PageProps<"/[lang]/trajetoria">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = career[lang];

  return (
    <>
      <PageHeader kicker={t.kicker} title={t.title} intro={t.intro}>
        {resumeHref && (
          <ButtonLink href={resumeHref} download>
            {common[lang].resume}
          </ButtonLink>
        )}
      </PageHeader>

      <Block title={t.experienceTitle}>
        <ol className="flex flex-col gap-4">
          {t.experience.map((item) => (
            <li
              key={item.period}
              className="reveal flex flex-col gap-4 rounded-[20px] bg-surface p-6 md:flex-row md:gap-12 md:p-8"
            >
              <div className="flex flex-col gap-1.5 leading-normal md:w-60 md:shrink-0">
                <p className="font-mono text-[13px] text-ember">{item.period}</p>
                <p className="text-sm text-mist">{item.org}</p>
              </div>
              <div className="flex flex-1 flex-col gap-3">
                <h3 className="text-[22px] font-medium leading-normal md:text-[26px]">{item.role}</h3>
                <p className="text-[15px] leading-normal text-mist">{item.text}</p>
                <Tags items={item.tags} />
              </div>
            </li>
          ))}
        </ol>
      </Block>

      <Block title={t.skillsTitle}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.skills.map((skill) => (
            <li
              key={skill.name}
              className="reveal flex flex-col gap-2 rounded-2xl border border-surface p-6 leading-normal transition-colors hover:border-ember"
            >
              <h3 className="text-lg font-medium">{skill.name}</h3>
              <p className="text-sm text-mist">{skill.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t.educationTitle}>
        <ul>
          {t.education.map((item) => (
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

      <FinalCtas lang={lang} />
    </>
  );
}
