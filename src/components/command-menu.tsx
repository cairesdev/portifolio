"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export type Command = { label: string; href: string };

const normalize = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Menu de comandos aberto pelo botão ou por Ctrl+K / Cmd+K. */
export function CommandMenu({
  commands,
  copy,
}: {
  commands: Command[];
  copy: { title: string; placeholder: string; empty: string };
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const results = commands.filter((command) => normalize(command.label).includes(normalize(query)));

  const open = () => {
    setQuery("");
    dialog.current?.showModal();
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (command: Command) => {
    dialog.current?.close();
    if (command.href.startsWith("/") && !command.href.endsWith(".pdf")) router.push(command.href);
    else window.location.assign(command.href);
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={copy.title}
        className="cursor-pointer rounded-lg border border-surface px-3 py-2 font-mono text-xs text-ash transition-colors hover:text-paper"
      >
        Ctrl K
      </button>
      <dialog
        ref={dialog}
        aria-label={copy.title}
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
        className="m-auto mt-[12vh] w-[min(560px,calc(100vw-2rem))] rounded-2xl border border-surface bg-carbon p-0 text-paper backdrop:bg-black/70"
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (results[0]) go(results[0]);
          }}
        >
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
            className="w-full border-b border-surface bg-transparent px-5 py-4 outline-none placeholder:text-ash"
          />
        </form>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {results.map((command) => (
            <li key={command.href}>
              <button
                type="button"
                onClick={() => go(command)}
                className="w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-[15px] text-mist hover:bg-surface hover:text-paper focus-visible:bg-surface"
              >
                {command.label}
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-2.5 text-[15px] text-ash">{copy.empty}</li>}
        </ul>
      </dialog>
    </>
  );
}
