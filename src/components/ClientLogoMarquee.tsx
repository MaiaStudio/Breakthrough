"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { CLIENT_LOGOS } from "@/data/breakthrough";

export function ClientLogoMarquee() {
  const [showAllClients, setShowAllClients] = useState(false);

  return (
    <section
      id="clients"
      data-theme="light"
      className="relative bg-[#f9f8f3] py-10 md:py-14 border-y border-black/[0.08] text-[#151314] [content-visibility:auto] [contain-intrinsic-size:auto_180px]"
    >
      <div className="mx-auto mb-6 flex max-w-[1440px] items-center justify-between px-6 md:px-10">
        <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#555557]">
          Trusted by hundreds of organizations
        </p>
        <button
          type="button"
          aria-expanded={showAllClients}
          onClick={() => setShowAllClients((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[#151314]/75 transition-colors hover:text-[#ff8b77]"
        >
          <span>{showAllClients ? "Hide client directory" : "See all our clients"}</span>
          {showAllClients ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Continuous Seamless Client Logo Marquee (crisp dark logos on light cream) */}
      <div className="bt-logo-marquee-wrap bt-fade-edges relative w-full overflow-hidden py-3">
        <div className="bt-logo-marquee-track items-center">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-14 pr-14 md:gap-20 md:pr-20"
            >
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={`${dup}-${client.name}`}
                  className="flex h-10 shrink-0 items-center justify-center opacity-70 transition-opacity duration-300 hover:opacity-100"
                  title={`${client.name} — ${client.industry}`}
                >
                  <img
                    src={client.src}
                    alt={dup === 0 ? client.name : ""}
                    loading="lazy"
                    decoding="async"
                    className="max-h-9 w-auto max-w-[138px] object-contain grayscale contrast-125 mix-blend-multiply"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Expandable Full 20-Client Grid */}
      {showAllClients && (
        <div className="mx-auto mt-8 max-w-[1440px] px-6 md:px-10">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:grid-cols-4 lg:grid-cols-5">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border border-black/[0.06] bg-[#f9f8f3] px-4 py-5 text-center transition-colors hover:border-[#ff8b77]/50"
              >
                <img
                  src={client.src}
                  alt={client.name}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto max-w-[120px] object-contain grayscale contrast-125 mix-blend-multiply opacity-85"
                />
                <span className="text-[11px] font-medium text-[#555557]">
                  {client.industry}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
