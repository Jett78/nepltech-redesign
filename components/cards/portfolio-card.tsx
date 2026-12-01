"use client";
import { Portfolio } from "@/types/portfolio";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const PortfolioCard = ({
  item,
  dimmed = false,
}: {
  item: Portfolio;
  dimmed?: boolean;
}) => {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Link
      href={item?.projectLink || "#"}
      target="_blank"
      onClick={(e) => {
        if (!item?.projectLink) {
          e.preventDefault();
        }
      }}
      className="group block h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-secondarymain/15 bg-white transition duration-300 group-hover:-translate-y-1.5 group-hover:border-secondarymain/40 ${
          dimmed ? "opacity-60 blur-[1.5px] saturate-50" : ""
        }`}
      >
        {/* Spotlight glow that follows the cursor (React Bits Spotlight Card) */}
        <span
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(22,75,159,0.13), transparent 65%)",
          }}
        />
        <figure className="relative overflow-hidden">
          <Image
            src={item.imageUrl}
            width={1000}
            height={1000}
            alt={item.title}
            loading="lazy"
            className="h-60 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-72"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0B2E5C]/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
          {item.projectCategory && (
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-secondarymain">
              {item.projectCategory}
            </span>
          )}
          <span className="absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 text-sm font-bold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            View Project
            <Icon icon="mynaui:arrow-up-right" width="17" height="17" />
          </span>
        </figure>

        <div className="flex flex-1 items-start justify-between gap-3 p-5">
          <header>
            <h2 className="text-base font-bold text-[#0B2E5C] transition group-hover:text-secondarymain">
              {item.title}
            </h2>
            {item.description ? (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                {item.description}
              </p>
            ) : (
              <p className="mt-1 text-xs font-medium text-zinc-500">
                {item.projectCategory}
              </p>
            )}
          </header>
          <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-secondarymain/10 text-secondarymain transition duration-300 group-hover:bg-primarymain group-hover:text-white">
            <Icon icon="mynaui:arrow-up-right" width="17" height="17" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PortfolioCard;
