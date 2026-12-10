"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import iconApi from "@/assets/icon-api.svg";
import iconData from "@/assets/icon-data.svg";
import iconInfra from "@/assets/icon-infra.svg";
import iconInterface from "@/assets/icon-interface.svg";
import type { HomeContent } from "@/content/home";

const icons: Record<string, typeof iconApi> = {
  interface: iconInterface,
  api: iconApi,
  data: iconData,
  infra: iconInfra,
};

export function LayerExplorer({ copy, casesHref }: { copy: HomeContent["layers"]; casesHref: string }) {
  const [selected, setSelected] = useState("api");
  const layer = copy.items.find((item) => item.key === selected) ?? copy.items[0];
  const details = [
    { label: copy.labels.what, text: layer.what },
    { label: copy.labels.tools, text: layer.tools },
    { label: copy.labels.where, text: layer.where },
  ];

  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {copy.items.map((item) => {
          const active = item.key === layer.key;
          return (
            <button
              key={item.key}
              type="button"
              aria-pressed={active}
              onClick={() => setSelected(item.key)}
              className={`flex cursor-pointer flex-col items-start gap-3.5 rounded-[20px] border-2 bg-surface p-5 text-left transition-[transform,border-color] hover:-translate-y-1 md:p-7 ${active ? "border-ember" : "border-transparent hover:border-ash"}`}
            >
              <Image src={icons[item.key]} alt="" width={32} height={32} />
              <span className="text-2xl font-medium leading-normal">{item.name}</span>
              <span className={`font-mono text-xs leading-normal ${active ? "text-ember" : "text-mist"}`}>
                {item.tech}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="rounded-[20px] border border-surface p-6 md:p-10">
        <dl key={layer.key} className="rise grid gap-8 md:grid-cols-3 md:gap-12">
          {details.map((detail) => (
            <div key={detail.label} className="flex flex-col gap-2.5">
              <dt className="font-mono text-xs leading-normal text-ash">{detail.label}</dt>
              <dd className="text-lg leading-normal">{detail.text}</dd>
            </div>
          ))}
        </dl>
        <Link href={casesHref} className="mt-6 inline-block text-[15px] font-medium text-ember hover:text-paper">
          {copy.cases}
        </Link>
      </div>
    </>
  );
}
