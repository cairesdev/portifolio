"use client";

import Link from "next/link";
import { useRef } from "react";
import { buttonClass } from "./ui";

export function MobileMenu({
  links,
  talk,
  labels,
}: {
  links: { label: string; href: string }[];
  talk: { label: string; href: string };
  labels: { menu: string; close: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="cursor-pointer rounded-full border border-surface px-4 py-[11px] text-sm font-medium leading-normal"
      >
        {labels.menu}
      </button>
      <dialog
        ref={dialog}
        aria-label={labels.menu}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-carbon p-6 text-paper"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={close}
            className="cursor-pointer rounded-full border border-surface px-4 py-[11px] text-sm font-medium"
          >
            {labels.close}
          </button>
        </div>
        <nav className="mt-8 flex flex-col items-start gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close} className="text-3xl font-medium">
              {link.label}
            </Link>
          ))}
          <Link href={talk.href} onClick={close} className={`mt-4 ${buttonClass("primary")}`}>
            {talk.label}
          </Link>
        </nav>
      </dialog>
    </>
  );
}
