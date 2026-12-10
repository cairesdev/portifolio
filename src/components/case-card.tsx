import Image from "next/image";
import Link from "next/link";
import coverPortals from "@/assets/cover-portals.svg";
import { caseSlugs, caseSummaries, type CaseKey } from "@/content/cases";
import { common } from "@/content/common";
import type { Locale } from "@/i18n/config";
import { Tags } from "./ui";

/**
 * Ilustração da capa. No cartão tem 628 x 380; na página do case (`wide`) é a mesma
 * janela ampliada num quadro 1280 x 560.
 */
export function CaseCover({ kind, wide = false }: { kind: CaseKey; wide?: boolean }) {
  const ratio = wide ? "aspect-[16/7]" : "aspect-[628/380]";

  if (kind === "portals") {
    return (
      <div className={`relative overflow-hidden bg-surface ${ratio}`}>
        <Image
          src={coverPortals}
          alt=""
          className={`absolute left-[6.37%] w-[87.26%] max-w-none ${wide ? "top-[16%]" : "top-[11.58%]"}`}
        />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-ember ${ratio}`}>
      <svg
        aria-hidden
        viewBox={wide ? "0 0 628 274.75" : "0 0 628 380"}
        className="h-full w-full"
        fill="none"
      >
        <rect x="40" y="44" width="548" height="380" rx="14" fill="#F9FBFF" />
        {[57.5, 70.5, 83.5].map((cx) => (
          <circle key={cx} cx={cx} cy="59.5" r="3.5" fill="#7F7F7F" />
        ))}
        <g textAnchor="middle" fontSize="44" style={{ fontFamily: "var(--font-anton)" }}>
          <text x="314" y="165" fill="#161616">
            GESTÃO PÚBLICA
          </text>
          <text x="314" y="219" fill="#FA681D">
            SEM PAPEL PERDIDO
          </text>
        </g>
        <rect x="149.6" y="262" width="328.8" height="10" rx="5" fill="#7F7F7F" opacity="0.35" />
        <rect x="172" y="294.5" width="185.3" height="35" rx="8" stroke="#7F7F7F" />
        <rect x="368.8" y="294" width="98.6" height="36" rx="8" fill="#161616" />
      </svg>
    </div>
  );
}

export function CaseCard({ lang, kind }: { lang: Locale; kind: CaseKey }) {
  const item = caseSummaries[lang][kind];

  return (
    <Link
      href={`/${lang}/projetos/${caseSlugs[kind]}`}
      className="reveal group flex flex-col overflow-hidden rounded-3xl bg-surface transition-transform hover:-translate-y-1"
    >
      <CaseCover kind={kind} />
      <div className="flex flex-col items-start gap-3.5 p-6 md:p-8">
        <p className="font-mono text-xs leading-normal text-ember">{item.kicker}</p>
        <h3 className="text-[30px] font-medium leading-[1.08] tracking-[-0.03em]">{item.title}</h3>
        <p className="text-[15px] leading-normal text-mist">{item.text}</p>
        <Tags items={item.tags} />
        <span className="text-[15px] font-medium leading-normal group-hover:text-ember">
          {common[lang].seeCase}
        </span>
      </div>
    </Link>
  );
}
