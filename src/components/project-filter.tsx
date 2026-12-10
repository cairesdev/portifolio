"use client";

import { useState, type ReactNode } from "react";
import type { ProjectsContent } from "@/content/projects";

type Group = "modernization" | "team";

/** Os cartões chegam prontos do servidor; aqui só se escolhe quais aparecem. */
export function ProjectFilter({
  copy,
  items,
}: {
  copy: ProjectsContent["filters"];
  items: { group: Group; card: ReactNode }[];
}) {
  const [filter, setFilter] = useState<"all" | Group>("all");
  const options = ["all", "modernization", "team"] as const;

  return (
    <>
      <div role="group" aria-label={copy.label} className="shell flex flex-wrap gap-2 py-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={`cursor-pointer rounded-full border px-4 py-[9px] text-sm font-medium leading-normal transition-colors ${
              filter === option ? "border-ember bg-ember text-carbon" : "border-surface text-mist hover:text-paper"
            }`}
          >
            {copy[option]}
          </button>
        ))}
      </div>

      <div className="shell grid gap-6 py-10 lg:grid-cols-2">
        {items.map((item) => (
          <div key={item.group} hidden={filter !== "all" && filter !== item.group} className="flex flex-col *:flex-1">
            {item.card}
          </div>
        ))}
      </div>
    </>
  );
}
