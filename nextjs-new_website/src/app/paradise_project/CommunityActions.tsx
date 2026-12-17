"use client";

import { useState } from "react";
import Link from "next/link";
import { Lato } from "next/font/google";

const lato = Lato({ subsets: ["latin"], weight: ["400", "700"] });

const SECTIONS = [
  { key: "artistStatement", label: "Artist Statement" },
  { key: "inspiration", label: "Inspiration" },
  { key: "dedication", label: "Dedication" },
] as const;

type Props = {
  slug: string;
  name: string;
  artistStatement?: string;
  inspiration?: string;
  dedication?: string;
};

export default function CommunityActions({
  slug,
  name,
  artistStatement,
  inspiration,
  dedication,
}: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<(typeof SECTIONS)[number]["key"]>("artistStatement");
  const texts: Record<string, string | undefined> = { artistStatement, inspiration, dedication };
  const panelId = `community-details-${slug}`;

  return (
    <div className="w-full">
      <div className="mt-6 flex w-full flex-col gap-[16px] sm:flex-row sm:items-center sm:justify-center sm:gap-[8px]">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className={`${lato.className} inline-flex h-[40px] w-full items-center justify-center rounded-full bg-[#E3E3E3] px-5 text-[17px] font-normal text-[#701A99] sm:w-[180px]`}
        >
          {open ? "Hide Details" : "View Details"}
        </button>
        <Link
          href={`/paradise_project/${slug}`}
          aria-label={`Explore ${name} gallery`}
          className={`${lato.className} inline-flex h-[40px] w-full items-center justify-center gap-2 rounded-full bg-[#701A99] px-5 text-[17px] font-normal text-white sm:w-auto`}
        >
          Explore
          <svg aria-hidden="true" className="h-3 w-2" viewBox="0 0 8 12" fill="none">
            <path d="m1 1 5 5-5 5" stroke="currentColor" strokeWidth="2" />
          </svg>
        </Link>
      </div>

      <div id={panelId} hidden={!open} className="mt-4 rounded-lg bg-white p-4">
        <div className="flex flex-wrap gap-2">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={active === s.key}
              onClick={() => setActive(s.key)}
              className={`${lato.className} rounded-full border px-3 py-1 text-sm ${
                active === s.key
                  ? "border-[#701A99] bg-[#701A99] text-white"
                  : "border-[#D8CEE5] bg-white text-[#4B3B5B]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className={`${lato.className} mt-4 whitespace-pre-line text-base leading-7 text-[#352F39]`}>
          {texts[active] || "Details coming soon."}
        </p>
      </div>
    </div>
  );
}
