import { common } from "@/content/common";
import type { Locale } from "@/i18n/config";
import { social } from "@/lib/site";
import { MotionToggle } from "./motion-toggle";
import { Brand } from "./ui";

export function Footer({ lang }: { lang: Locale }) {
  const t = common[lang];

  return (
    <footer className="shell flex flex-col gap-6 py-10">
      <div className="h-px w-full bg-surface" />
      <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <Brand size="sm" />
        <ul className="flex items-center font-mono text-xs leading-normal text-mist">
          {social.map((item, index) => (
            <li key={item.name}>
              {index > 0 && <span aria-hidden>&nbsp;·&nbsp;</span>}
              <a href={item.href} target="_blank" rel="noreferrer" className="lowercase hover:text-paper">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
        <MotionToggle pause={t.motion.pause} resume={t.motion.resume} />
      </div>
    </footer>
  );
}
