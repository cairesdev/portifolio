import { common } from "@/content/common";
import type { Locale } from "@/i18n/config";
import { resumeHref, social } from "@/lib/site";
import { SectionShapes } from "./shapes";
import { ButtonLink } from "./ui";

const title = "text-[28px] font-medium leading-[1.08] tracking-[-0.03em] md:text-[40px]";

export function FinalCtas({ lang }: { lang: Locale }) {
  const t = common[lang];

  return (
    <section className="relative">
      <SectionShapes id="cta" />
      <div className="shell relative grid gap-6 py-16 md:py-28 lg:grid-cols-2">
        <div className="reveal flex flex-col items-start gap-5 rounded-3xl bg-ember p-8 text-carbon md:p-12">
          <p className="font-mono text-[13px] leading-normal">{t.clients.kicker}</p>
          <h2 className={title}>{t.clients.title}</h2>
          <ButtonLink href={`/${lang}/contato`} variant="dark">
            {t.clients.action}
          </ButtonLink>
        </div>
        <div className="reveal flex flex-col items-start gap-5 rounded-3xl bg-surface p-8 md:p-12">
          <p className="font-mono text-[13px] leading-normal text-ember">{t.recruiters.kicker}</p>
          <h2 className={title}>{t.recruiters.title}</h2>
          {resumeHref ? (
            <ButtonLink href={resumeHref} download>
              {t.resume}
            </ButtonLink>
          ) : (
            <ButtonLink href={social[1].href}>{t.recruiters.action}</ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
