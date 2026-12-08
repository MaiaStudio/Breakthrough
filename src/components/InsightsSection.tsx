"use client";

import React, { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { INSIGHTS_HEADER, INSIGHTS_ITEMS } from "@/data/breakthrough";

export function InsightsSection() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: "left" | "right") => {
    if (!railRef.current) return;
    const delta = direction === "left" ? -420 : 420;
    railRef.current.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      id="insights"
      data-theme="light"
      className="relative overflow-hidden bg-[#f9f8f3] py-24 text-[#151314] md:py-32 border-b border-black/10 [content-visibility:auto] [contain-intrinsic-size:auto_760px]"
    >
      {/* Centered Giant Header */}
      <div className="mx-auto max-w-[1440px] px-6 text-center md:px-10">
        <h2 className="text-[clamp(44px,8.5vw,132px)] font-normal leading-[1] tracking-[-0.04em] text-[#151314]">
          {INSIGHTS_HEADER.title}
        </h2>
        <p className="mt-4 text-[clamp(20px,2.2vw,32px)] font-normal tracking-[-0.02em] text-[#151314]">
          {INSIGHTS_HEADER.lastAddedPrefix}{" "}
          <span className="text-[#ff8b77]">
            {INSIGHTS_HEADER.lastAddedValue}
          </span>
        </p>
        <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-[1.65] text-[#555557]">
          {INSIGHTS_HEADER.subtitle}
        </p>

        {/* Horizontal Rail Navigation Arrows */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollRail("left")}
            aria-label="Scroll insights left"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-[#151314] shadow-xs transition-colors hover:border-[#ff8b77] hover:bg-[#ff8b77] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail("right")}
            aria-label="Scroll insights right"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-[#151314] shadow-xs transition-colors hover:border-[#ff8b77] hover:bg-[#ff8b77] hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Insights Card Rail (Clean solid white cards + vertical padding so hover lift never clips) */}
      <div
        ref={railRef}
        className="bt-no-scrollbar mt-9 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pt-3 pb-6 md:mt-11 md:px-10"
      >
        {INSIGHTS_ITEMS.map((item) => {
          const isExternal = item.href.startsWith("http");
          return (
            <a
              key={item.id}
              href={item.href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="group relative flex w-[320px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[22px] border border-black/10 bg-white p-7 text-center shadow-[0_14px_40px_rgba(21,19,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#ff8b77]/65 hover:shadow-[0_20px_48px_rgba(255,139,119,0.18)] sm:w-[390px] md:w-[440px]"
            >
              {/* Top Tag Pill + Date + Title */}
              <div className="flex flex-col items-center">
                <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#f9f8f3] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#151314]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: item.dotColor }}
                  />
                  {item.tag}
                </span>

                <p className="mt-6 text-xs font-medium text-[#6e6e72]">
                  {item.date}
                </p>

                <h3 className="mt-2.5 line-clamp-3 min-h-[3.6em] text-[22px] font-medium leading-[1.22] tracking-[-0.02em] text-[#151314] group-hover:text-[#ff8b77] transition-colors md:text-[26px]">
                  {item.title}
                </h3>
              </div>

              {/* Bottom Visual Frame */}
              <div className="relative mt-7 aspect-[16/11] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#eceae2]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                {item.badgeText && (
                  <span className="font-mono-label absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#151314] shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff8b77]" />
                    {item.badgeText}
                  </span>
                )}

                <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#151314]/85 text-white transition-all group-hover:bg-[#ff8b77]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
