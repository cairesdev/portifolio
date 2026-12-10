import type { ReactNode } from "react";
import { SectionShapes } from "./shapes";

/** Cabeçalho das páginas internas: etiqueta, título grande, resumo e fundo em movimento. */
export function PageHeader({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <SectionShapes id="header" />
      <div className="shell relative flex flex-col items-start gap-4 py-16 md:py-24">
        <p className="font-mono text-[13px] leading-normal text-ember">{kicker}</p>
        <h1 className="rise text-[40px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[72px]">{title}</h1>
        <p className="max-w-[720px] text-lg leading-normal text-mist md:text-xl">{intro}</p>
        {children}
      </div>
    </div>
  );
}

/** Seção com título de 36px usada nas páginas internas. */
export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="shell flex flex-col gap-8 py-12 md:py-[72px]">
      <h2 className="text-[28px] font-medium leading-[1.08] tracking-[-0.03em] md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}
