import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import logo from "@/assets/logo.svg";

const buttonVariants = {
  primary: "bg-ember text-carbon font-semibold hover:bg-paper",
  secondary: "border border-ash text-paper font-medium hover:border-paper",
  dark: "bg-carbon text-paper font-medium hover:bg-surface",
};

export function buttonClass(variant: keyof typeof buttonVariants = "primary") {
  return `inline-flex items-center justify-center rounded-full px-7 py-[15px] text-base leading-normal transition-colors ${buttonVariants[variant]}`;
}

export function ButtonLink({
  href,
  variant,
  download,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonVariants;
  download?: boolean;
  children: ReactNode;
}) {
  if (download) {
    return (
      <a href={href} download className={buttonClass(variant)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
    </Link>
  );
}

export function Brand({ size = "lg", cursor = false }: { size?: "lg" | "md" | "sm"; cursor?: boolean }) {
  const styles = {
    lg: { box: 34, gap: "gap-2.5", text: "text-lg xl:text-[22px]" },
    md: { box: 28, gap: "gap-2.5", text: "text-lg" },
    sm: { box: 24, gap: "gap-2", text: "text-[15px]" },
  }[size];

  return (
    <span className={`flex items-center ${styles.gap}`}>
      <Image src={logo} alt="" width={styles.box} height={styles.box} />
      <span className={`font-semibold leading-normal text-paper ${styles.text}`}>
        cairesdev<span className={cursor ? "cursor" : undefined}>_</span>
      </span>
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-lg border border-surface bg-carbon px-3 py-1.5 font-mono text-xs leading-normal text-mist">
      {children}
    </li>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </ul>
  );
}

export function SectionTitle({ kicker, title }: { kicker: string; title: string }) {
  return (
    <header className="flex flex-col gap-3">
      <p className="font-mono text-[13px] leading-normal text-ember">{kicker}</p>
      <h2 className="text-[32px] font-medium leading-[1.08] tracking-[-0.03em] md:text-5xl">{title}</h2>
    </header>
  );
}
