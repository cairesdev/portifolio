import Image from "next/image";
import logoHero from "@/assets/logo-hero.svg";
import { common } from "@/content/common";
import { home } from "@/content/home";
import type { Locale } from "@/i18n/config";
import { resumeHref } from "@/lib/site";
import { HeroShapes, HeroShapesMobile } from "./shapes";
import { ButtonLink } from "./ui";

const word = "rise block text-center font-semibold leading-none tracking-[-0.05em]";

/**
 * Abertura. As medidas do nome e do símbolo são proporcionais à largura (cqw),
 * seguindo o quadro de 1440 do Figma (e o de 390 no celular).
 */
export function Hero({ lang }: { lang: Locale }) {
  const t = home[lang].hero;
  const { availability, resume } = common[lang];

  return (
    <section className="relative overflow-hidden">
      <HeroShapes />
      <HeroShapesMobile />

      <div className="@container relative mx-auto w-full max-w-[1440px]">
        <div className="relative flex flex-col items-center pt-[8.72cqw] md:pt-[1.67cqw] xl:h-[56.39cqw]">
          <p className="z-10 order-first mb-4 flex items-center gap-2 self-start rounded-full bg-surface px-3.5 py-2 font-mono text-xs leading-normal text-mist max-xl:ml-6 xl:absolute xl:left-[5.56cqw] xl:top-4 xl:mb-0">
            <span aria-hidden className="size-2 rounded-full bg-ember" />
            {availability}
          </p>

          <div aria-hidden className="flex w-full flex-col items-center">
            <span className={`${word} text-[30.26cqw] md:text-[24.31cqw]`}>caires</span>
            <Image
              src={logoHero}
              alt=""
              loading="eager"
              className="assemble relative mt-[6.67cqw] h-auto w-[35.9cqw] md:-mt-[2.92cqw] md:w-[13.19cqw]"
            />
            <span
              className={`${word} mt-[8.72cqw] text-[30.26cqw] text-ember [--delay:0.15s] md:-mt-[2.22cqw] md:text-[20.83cqw]`}
            >
              dev
            </span>
          </div>

          <div className="shell flex flex-col items-start justify-between gap-8 py-10 md:flex-row md:items-end xl:contents">
            <div className="rise flex w-full max-w-[330px] flex-col gap-4 [--delay:0.35s] xl:absolute xl:left-[5.56cqw] xl:top-[41.53cqw]">
              <h1 className="text-[32px] font-medium leading-[1.08] tracking-[-0.03em] xl:text-4xl xl:leading-[1.08]">
                {t.headline}
              </h1>
              <p className="text-base leading-normal text-mist">{t.intro}</p>
            </div>

            <div className="rise flex flex-col items-start gap-3 [--delay:0.45s] md:items-end xl:absolute xl:right-[5.56cqw] xl:top-[40.83cqw]">
              <ButtonLink href={`/${lang}/projetos`}>{t.projects}</ButtonLink>
              {resumeHref && (
                <ButtonLink href={resumeHref} variant="secondary" download>
                  {resume}
                </ButtonLink>
              )}
              <p className="font-mono text-xs leading-normal text-mist">{t.stack}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
