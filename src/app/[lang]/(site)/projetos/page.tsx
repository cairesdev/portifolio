import { notFound } from "next/navigation";
import { CaseCard } from "@/components/case-card";
import { FinalCtas } from "@/components/final-ctas";
import { Block, PageHeader } from "@/components/page-header";
import { ProjectFilter } from "@/components/project-filter";
import { common } from "@/content/common";
import { projects, repositories } from "@/content/projects";
import { hasLocale } from "@/i18n/config";
import { pageMetadata } from "@/lib/metadata";
import { social } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/projetos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return pageMetadata(lang, "/projetos", common[lang].nav.projects, projects[lang].intro);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projetos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = projects[lang];

  return (
    <>
      <PageHeader kicker={t.kicker} title={t.title} intro={t.intro} />

      <ProjectFilter
        copy={t.filters}
        items={[
          { group: "modernization", card: <CaseCard lang={lang} kind="gestao" /> },
          { group: "team", card: <CaseCard lang={lang} kind="portals" /> },
        ]}
      />

      <Block title={t.githubTitle}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {repositories.map((name) => (
            <li key={name} className="flex">
              <a
                href={`${social[0].href}/${name}`}
                target="_blank"
                rel="noreferrer"
                className="flex w-full flex-col gap-2.5 rounded-2xl border border-surface p-5 text-sm leading-normal transition-colors hover:border-ember"
              >
                <span className="break-all font-mono">{name}</span>
                <span className="font-medium text-ember">{t.openRepo}</span>
              </a>
            </li>
          ))}
        </ul>
      </Block>

      <FinalCtas lang={lang} />
    </>
  );
}
