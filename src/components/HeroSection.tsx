"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Calendar } from "lucide-react";
import { HERO_CONTENT } from "@/data/breakthrough";
import { BreakthroughButton } from "./BreakthroughButton";

const InkRidges = dynamic(() => import("@/components/ui/ink-ridges"), {
  ssr: false,
});

interface HeroSectionProps {
  onOpenDiscovery: () => void;
}

const HERO_SUN_POSITION: [number, number] = [0.8, 0.74];

export function HeroSection({ onOpenDiscovery }: HeroSectionProps) {
  const [mountWebGL, setMountWebGL] = useState(false);

  useEffect(() => {
    if (mountWebGL) return;
    const wake = () => setMountWebGL(true);
    window.addEventListener("pointermove", wake, { passive: true, once: true });
    window.addEventListener("wheel", wake, { passive: true, once: true });
    window.addEventListener("touchstart", wake, { passive: true, once: true });
    window.addEventListener("scroll", wake, { passive: true, once: true });
    window.addEventListener("keydown", wake, { passive: true, once: true });
    return () => {
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("wheel", wake);
      window.removeEventListener("touchstart", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [mountWebGL]);

  return (
    <section
      id="hero"
      data-theme="light"
      className="relative min-h-[100svh] overflow-hidden bg-[#f9f8f3] text-[#151314]"
    >
      {/* Static high-fidelity preview of the exact InkRidges scene (covered seamlessly once WebGL loads) */}
      <img
        src="/breakthrough/images/hero-ink-ridges-preview.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="sync"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />

      {/* Interactive WebGL2 InkRidges Layer (dynamically loaded on first user interaction, covers static preview) */}
      {mountWebGL && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <InkRidges
            layers={4}
            seed={7}
            horizon={0.62}
            mist={0.68}
            drift={0.05}
            parallax={0.03}
            paintIn={0}
            sun={true}
            sunPosition={HERO_SUN_POSITION}
            sunSize={0.075}
            sunColor="#e86852"
            moon={false}
            scrollDepth={0.35}
            inkColor="#242224"
            grain={0.28}
            clouds={0.35}
            glow={0.48}
            birds={5}
            birdsEvery={14}
            dprCap={1.25}
            label="Sumi-e ink mountain ridges with drifting mist and rising sun"
            className="h-full w-full text-[#151314]"
          />
        </div>
      )}

      {/* Subtle bottom warm paper gradient so bottom copy stays effortlessly readable over the nearest ridge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[44%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(249,248,243,0) 0%, rgba(249,248,243,0.68) 48%, rgba(249,248,243,0.92) 82%, #f9f8f3 100%)",
        }}
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end pt-28 pb-12 md:pt-36 md:pb-16">
        {/* Giant Continuous Horizontal Marquee H1 */}
        <div className="w-full overflow-hidden py-2 md:py-4">
          <h1 className="sr-only">{HERO_CONTENT.marqueeHeadline}</h1>
          <div className="bt-hero-marquee-track select-none" aria-hidden="true">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap pr-10 text-[clamp(52px,9.5vw,138px)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151314]">
                  {HERO_CONTENT.marqueeHeadline}
                </span>
                <span className="whitespace-nowrap pr-10 text-[clamp(52px,9.5vw,138px)] font-normal leading-[1.02] text-[#ff8b77]">
                  —
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Editorial 2-Column Split */}
        <div className="mx-auto mt-10 w-full max-w-[1440px] px-6 md:mt-14 md:px-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: H2 Tagline + Primary Discovery Call Button */}
            <div className="lg:col-span-7">
              <h2 className="max-w-[660px] text-[clamp(22px,2.25vw,32px)] font-normal leading-[1.35] tracking-[-0.02em] text-[#151314]">
                {HERO_CONTENT.tagline}
              </h2>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <BreakthroughButton
                  variant="dark"
                  onClick={onOpenDiscovery}
                  className="group gap-3 px-6 py-3.5 text-[15px] font-semibold shadow-[0_12px_32px_rgba(21,19,20,0.16)]"
                >
                  <span>{HERO_CONTENT.ctaLabel}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[#ff8b77] transition-colors group-hover:bg-white/25 group-hover:text-white">
                    <Calendar className="h-3.5 w-3.5" />
                  </span>
                </BreakthroughButton>
              </div>
            </div>

            {/* Right Column: Agency Intro Paragraph + Handwritten Script Tagline */}
            <div className="lg:col-span-5 lg:pl-8">
              <p className="max-w-[440px] text-[15px] leading-[1.7] text-[#333336]">
                {HERO_CONTENT.introParagraph}
              </p>
              <p className="font-script mt-4 text-[30px] leading-none text-[#ff8b77]">
                {HERO_CONTENT.scriptTagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
