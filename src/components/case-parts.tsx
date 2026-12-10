import Link from "next/link";
import type { CaseKey } from "@/content/cases";
import { CaseCover } from "./case-card";

export function Cover({ kind }: { kind: CaseKey }) {
  return (
    <div className="shell py-4">
      <div className="assemble overflow-hidden rounded-3xl">
        <CaseCover kind={kind} wide />
      </div>
    </div>
  );
}

export function Facts({ items }: { items: readonly { label: string; value: string }[] }) {
  return (
    <div className="shell py-6">
      <dl className="grid gap-8 rounded-[20px] bg-surface p-6 leading-normal md:grid-cols-2 md:p-8 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1.5">
            <dt className="font-mono text-xs text-ash">{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function PointCards({
  items,
  numbered = false,
}: {
  items: readonly { title: string; text: string }[];
  numbered?: boolean;
}) {
  return (
    <ul className={`grid gap-5 md:grid-cols-2 ${items.length > 2 ? "lg:grid-cols-4" : "md:gap-6"}`}>
      {items.map((item, index) => (
        <li key={item.title} className="reveal flex flex-col gap-2.5 rounded-[20px] bg-surface p-7 leading-normal">
          {numbered && <span className="font-mono text-xs text-ember">0{index + 1}</span>}
          <h3 className="text-[22px] font-medium">{item.title}</h3>
          <p className="text-[15px] text-mist">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function NextCase({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <div className="shell flex flex-col items-start gap-2 py-10">
      <p className="font-mono text-xs leading-normal text-ash">{label}</p>
      <Link
        href={href}
        className="text-[26px] font-medium leading-[1.08] tracking-[-0.03em] text-ember hover:text-paper md:text-[32px]"
      >
        {title} →
      </Link>
    </div>
  );
}
