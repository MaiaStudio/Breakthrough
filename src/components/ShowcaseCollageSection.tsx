"use client";

import React, { useEffect, useRef } from "react";
import {
  SHOWCASE_TILES_ROW_1,
  SHOWCASE_TILES_ROW_2,
} from "@/data/breakthrough";
import { prefersReducedMotion } from "@/lib/splitMaskedLines";
import type { ShowcaseTile } from "@/types/content";

export function ShowcaseCollageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let cancelled = false;
    let initialized = false;
    let cleanup: (() => void) | undefined;

    const initGsap = async () => {
      if (initialized || cancelled) return;
      initialized = true;

      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        if (row1Ref.current && sectionRef.current) {
          gsap.fromTo(
            row1Ref.current,
            { xPercent: 1.8 },
            {
              xPercent: -3.2,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
        if (row2Ref.current && sectionRef.current) {
          gsap.fromTo(
            row2Ref.current,
            { xPercent: -3.2 },
            {
              xPercent: 1.8,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
      }, sectionRef);

      cleanup = () => ctx.revert();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          initGsap();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(sectionEl);

    return () => {
      cancelled = true;
      io.disconnect();
      cleanup?.();
    };
  }, []);

  const renderTile = (tile: ShowcaseTile) => {
    const toneClasses =
      tile.bgTone === "dark"
        ? "bg-[#111113]"
        : tile.bgTone === "coral"
        ? "bg-[#ff8b77]"
        : "bg-[#eceae2]";

    return (
      <div
        key={tile.id}
        className={`relative block aspect-[16/10] overflow-hidden rounded-2xl border border-black/[0.06] ${toneClasses}`}
      >
        <img
          src={tile.image}
          alt={`${tile.client} — ${tile.category}`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${
            tile.imagePosition ?? "object-center"
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-85" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-white/70">
              {tile.category}
            </p>
            <p className="mt-0.5 text-base font-semibold tracking-tight md:text-lg">
              {tile.client}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-semibold text-white">
            {tile.metric}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      data-theme="light"
      aria-label="Featured work showcase"
      className="relative overflow-hidden bg-[#f9f8f3] pb-20 md:pb-28 [content-visibility:auto] [contain-intrinsic-size:auto_760px]"
    >
      <div className="mx-auto max-w-[1520px] space-y-5 px-4 md:space-y-6 md:px-6">
        <div
          ref={row1Ref}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 will-change-transform"
        >
          {SHOWCASE_TILES_ROW_1.map(renderTile)}
        </div>
        <div
          ref={row2Ref}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 will-change-transform"
        >
          {SHOWCASE_TILES_ROW_2.map(renderTile)}
        </div>
      </div>
    </section>
  );
}
