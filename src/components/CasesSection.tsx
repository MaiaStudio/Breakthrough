"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, TrendingUp } from "lucide-react";
import { CASES_HEADER, CASE_STUDIES } from "@/data/breakthrough";
import {
  prefersReducedMotion,
  splitElementIntoMaskedLines,
} from "@/lib/splitMaskedLines";
import { HandDrawnCurvedArrow } from "./icons";
import { BreakthroughButton } from "./BreakthroughButton";

type GsapInstance = typeof import("gsap").default;
type GsapTimeline = ReturnType<GsapInstance["timeline"]>;

interface CasesSectionProps {
  onOpenDiscovery: () => void;
}

export function CasesSection({ onOpenDiscovery }: CasesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const isInitializedRef = useRef(false);
  const gsapRef = useRef<GsapInstance | null>(null);
  const activeTlRef = useRef<GsapTimeline | null>(null);

  const topBarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const textSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const linesMapRef = useRef<HTMLElement[][]>([]);

  const getGsap = useCallback(async () => {
    if (!gsapRef.current) {
      gsapRef.current = (await import("gsap")).default;
    }
    return gsapRef.current;
  }, []);

  const applyInstantStates = useCallback(
    async (currentIdx: number) => {
      const gsap = await getGsap();
      isInitializedRef.current = true;
      CASE_STUDIES.forEach((_, idx) => {
        const isActive = idx === currentIdx;
        const topBar = topBarRefs.current[idx];
        const img = imgRefs.current[idx];
        const textWrap = textSlideRefs.current[idx];

        if (textWrap) {
          const splitEls = Array.from(
            textWrap.querySelectorAll<HTMLElement>("[data-bt-case-split]")
          );
          const allLines = splitEls.flatMap((el) =>
            splitElementIntoMaskedLines(el)
          );
          linesMapRef.current[idx] = allLines;

          gsap.set(textWrap, {
            autoAlpha: isActive ? 1 : 0,
            pointerEvents: isActive ? "auto" : "none",
          });
          gsap.set(allLines, { yPercent: isActive ? 0 : 110 });
        }

        if (topBar) {
          gsap.set(topBar, {
            autoAlpha: isActive ? 1 : 0,
            pointerEvents: isActive ? "auto" : "none",
          });
        }

        if (img) {
          gsap.set(img, {
            autoAlpha: isActive ? 1 : 0,
            clipPath: isActive
              ? "inset(0% 0% 0% 0%)"
              : "inset(100% 0% 0% 0%)",
            scale: 1,
            zIndex: isActive ? 2 : 1,
          });
        }
      });
    },
    [getGsap]
  );

  const goToCase = useCallback(
    async (targetIdx: number) => {
      const currentIdx = activeIndexRef.current;
      if (isAnimatingRef.current || targetIdx === currentIdx) return;

      const gsap = await getGsap();
      if (!isInitializedRef.current) {
        await applyInstantStates(currentIdx);
      }

      const outTop = topBarRefs.current[currentIdx];
      const inTop = topBarRefs.current[targetIdx];
      const outImg = imgRefs.current[currentIdx];
      const inImg = imgRefs.current[targetIdx];
      const outText = textSlideRefs.current[currentIdx];
      const inText = textSlideRefs.current[targetIdx];
      const outLines = linesMapRef.current[currentIdx] || [];
      const inLines = linesMapRef.current[targetIdx] || [];

      if (!outText || !inText) return;

      if (prefersReducedMotion()) {
        activeIndexRef.current = targetIdx;
        setActiveIndex(targetIdx);
        await applyInstantStates(targetIdx);
        return;
      }

      isAnimatingRef.current = true;
      setActiveIndex(targetIdx);

      // Prepare incoming slide
      gsap.set(inText, { autoAlpha: 1, pointerEvents: "auto" });
      gsap.set(inLines, { yPercent: 110 });
      if (inTop) gsap.set(inTop, { autoAlpha: 0, pointerEvents: "auto" });
      if (inImg) {
        gsap.set(inImg, {
          autoAlpha: 1,
          clipPath: "inset(100% 0% 0% 0%)",
          scale: 1.07,
          zIndex: 3,
        });
      }
      if (outImg) {
        gsap.set(outImg, {
          clipPath: "inset(0% 0% 0% 0%)",
          zIndex: 2,
        });
      }

      activeTlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          if (outImg) gsap.set(outImg, { autoAlpha: 0, zIndex: 1, scale: 1 });
          if (inImg) gsap.set(inImg, { zIndex: 2 });
          if (outTop) gsap.set(outTop, { pointerEvents: "none" });
          activeIndexRef.current = targetIdx;
          isAnimatingRef.current = false;
          activeTlRef.current = null;
        },
      });
      activeTlRef.current = tl;

      // Exit phase (t = 0): top bar fades, outgoing lines mask-slide UP (-110%), outgoing image wipes UP
      if (outTop) {
        tl.to(outTop, { autoAlpha: 0, duration: 0.25, ease: "power2.out" }, 0);
      }
      tl.to(
        outLines,
        {
          yPercent: -110,
          duration: 0.6,
          ease: "power4.inOut",
          stagger: { amount: 0.25 },
        },
        0
      );
      if (outImg) {
        tl.to(
          outImg,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            scale: 1.04,
            duration: 0.6,
            ease: "power4.inOut",
          },
          0
        );
      }

      // Entrance phase (overlapping at ">-=0.3"): incoming lines rise from below + incoming image wipes open
      tl.to(
        inLines,
        {
          yPercent: 0,
          duration: 0.7,
          ease: "power4.inOut",
          stagger: { amount: 0.4 },
        },
        ">-=0.3"
      );
      if (inImg) {
        tl.to(
          inImg,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 0.75,
            ease: "power4.inOut",
          },
          "<"
        );
      }
      if (inTop) {
        tl.to(
          inTop,
          { autoAlpha: 1, duration: 0.25, ease: "power2.inOut" },
          0.5
        );
      }

      tl.set(outText, { autoAlpha: 0, pointerEvents: "none" }, ">");
    },
    [applyInstantStates, getGsap]
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let cancelled = false;
    const init = () => {
      if (cancelled || isInitializedRef.current) return;
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled && !isInitializedRef.current) {
            void applyInstantStates(activeIndexRef.current);
          }
        });
      } else {
        void applyInstantStates(activeIndexRef.current);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          init();
        }
      },
      { rootMargin: "350px 0px" }
    );
    io.observe(sectionEl);

    let lastWidth = window.innerWidth;
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (!isInitializedRef.current || window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        activeTlRef.current?.kill();
        activeTlRef.current = null;
        isAnimatingRef.current = false;
        void applyInstantStates(activeIndexRef.current);
      }, 150);
    };

    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      io.disconnect();
      activeTlRef.current?.kill();
      activeTlRef.current = null;
      window.removeEventListener("resize", onResize);
      if (resizeTimer) clearTimeout(resizeTimer);
    };
  }, [applyInstantStates]);

  const handlePrev = () => {
    const prev =
      (activeIndexRef.current - 1 + CASE_STUDIES.length) % CASE_STUDIES.length;
    void goToCase(prev);
  };

  const handleNext = () => {
    const next = (activeIndexRef.current + 1) % CASE_STUDIES.length;
    void goToCase(next);
  };

  return (
    <section
      id="cases"
      ref={sectionRef}
      data-theme="light"
      className="relative overflow-hidden bg-[#f9f8f3] pt-14 pb-24 text-[#151314] md:pt-24 md:pb-32 [content-visibility:auto] [contain-intrinsic-size:auto_1050px]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Centered Giant Heading + Handwritten "Measured in ROI" Annotation */}
        <div className="relative mx-auto flex max-w-[920px] flex-col items-center text-center">
          <div className="relative inline-block">
            <h2 className="text-[clamp(52px,9.4vw,136px)] font-normal leading-[0.98] tracking-[-0.04em] text-[#151314]">
              {CASES_HEADER.title}
            </h2>

            {/* Handwritten Script Annotation + Curved Arrow */}
            <div className="pointer-events-none hidden sm:flex flex-col items-start text-[#ff8b77] absolute -right-32 -top-8 md:-right-44 md:-top-6">
              <span className="font-script whitespace-nowrap text-[26px] md:text-[32px] leading-none -rotate-6">
                {CASES_HEADER.scriptLabel}
              </span>
              <HandDrawnCurvedArrow className="mt-1 -ml-3 h-7 w-7 text-[#ff8b77]" />
            </div>
          </div>

          <span className="font-script mt-2 text-2xl text-[#ff8b77] sm:hidden">
            {CASES_HEADER.scriptLabel}
          </span>

          <p className="mt-6 max-w-[560px] text-[15px] leading-[1.65] text-[#555557] md:text-[17px]">
            {CASES_HEADER.subtitle}
          </p>
        </div>

        {/* Dramatic Giant Dark Curved Oval Showcase Stage */}
        <div className="relative mt-14 md:mt-16">
          {/* True Smooth Dark Ellipse Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-4 top-16 mx-auto max-w-[1220px] rounded-[50%] bg-[#09090b] shadow-[0_35px_90px_rgba(0,0,0,0.22)] md:top-20"
          />

          {/* Main Featured Case Card */}
          <div className="relative z-10 mx-auto max-w-[960px]">
            <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0d0d10] shadow-[0_28px_80px_rgba(0,0,0,0.38)]">
              {/* Top Bar inside Showcase Window — stacked grid for smooth crossfade */}
              <div className="grid grid-cols-1 grid-rows-1 border-b border-white/10 px-5 py-4 md:px-7">
                {CASE_STUDIES.map((study, idx) => (
                  <div
                    key={study.id}
                    ref={(el) => {
                      topBarRefs.current[idx] = el;
                    }}
                    style={{
                      opacity: idx === 0 ? 1 : 0,
                      visibility: idx === 0 ? "visible" : "hidden",
                      pointerEvents: idx === 0 ? "auto" : "none",
                    }}
                    className="col-start-1 row-start-1 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-2 w-2 rounded-full bg-[#ff8b77]" />
                      <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-white/60">
                        {study.category}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#ff8b77]/15 px-3.5 py-1.5 text-xs font-semibold text-[#ff8b77] border border-[#ff8b77]/30">
                      <TrendingUp className="h-3.5 w-3.5" />
                      <span>{study.result}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Case Content Split — Locked to Euclid Vision Group exact height (430px on desktop) across all 6 cases */}
              <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[430px]">
                {/* Fixed-height Visual Preview with Vertical Clip-Path Wipe */}
                <div className="relative h-[260px] sm:h-[340px] lg:h-[430px] overflow-hidden bg-[#141418] lg:col-span-7">
                  {CASE_STUDIES.map((study, idx) => (
                    <img
                      key={study.id}
                      ref={(el) => {
                        imgRefs.current[idx] = el;
                      }}
                      src={study.image}
                      alt={
                        idx === activeIndex
                          ? `${study.client} — ${study.title}`
                          : ""
                      }
                      aria-hidden={idx !== activeIndex}
                      loading="lazy"
                      decoding="async"
                      style={{
                        opacity: idx === 0 ? 1 : 0,
                        visibility: idx === 0 ? "visible" : "hidden",
                      }}
                      className={`absolute inset-0 h-full w-full object-cover will-change-[clip-path,transform] ${
                        study.imagePosition ?? "object-center"
                      }`}
                    />
                  ))}
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-black/45 via-transparent to-transparent" />
                </div>

                {/* Case Details with Masked Line-by-Line Reveal */}
                <div className="flex flex-col justify-between p-6 text-white md:p-8 lg:col-span-5 lg:h-[430px]">
                  <div className="grid grid-cols-1 grid-rows-1">
                    {CASE_STUDIES.map((study, idx) => (
                      <div
                        key={study.id}
                        ref={(el) => {
                          textSlideRefs.current[idx] = el;
                        }}
                        aria-hidden={idx !== activeIndex}
                        style={{
                          opacity: idx === 0 ? 1 : 0,
                          visibility: idx === 0 ? "visible" : "hidden",
                          pointerEvents: idx === 0 ? "auto" : "none",
                        }}
                        className="col-start-1 row-start-1"
                      >
                        <p
                          data-bt-case-split
                          className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#ff8b77]"
                        >
                          Case 0{idx + 1} / 0{CASE_STUDIES.length}
                        </p>
                        <h3
                          data-bt-case-split
                          className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-white md:text-[28px]"
                        >
                          {study.client}
                        </h3>
                        <p
                          data-bt-case-split
                          className="mt-2.5 text-base font-medium leading-snug text-white/90"
                        >
                          {study.title}
                        </p>
                        <p
                          data-bt-case-split
                          className="mt-4 text-sm leading-relaxed text-white/65"
                        >
                          {study.summary}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Case Navigation Controls */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous case study"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#ff8b77] hover:bg-[#ff8b77]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next case study"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#ff8b77] hover:bg-[#ff8b77]"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenDiscovery}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/80 hover:text-[#ff8b77] transition-colors"
                    >
                      <span>Discuss similar project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Case Quick-Switch Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 px-2">
              {CASE_STUDIES.map((study, idx) => (
                <button
                  key={study.id}
                  type="button"
                  aria-pressed={idx === activeIndex}
                  onClick={() => goToCase(idx)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    idx === activeIndex
                      ? "bg-white text-[#151314] shadow-md"
                      : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {study.client}
                </button>
              ))}
            </div>

            {/* Anchored Coral Primary CTA Button at Bottom of Dark Arch */}
            <div className="mt-8 flex justify-center">
              <BreakthroughButton
                variant="coral-light"
                onClick={onOpenDiscovery}
                className="px-8 py-4 text-[15px] font-semibold"
              >
                {CASES_HEADER.ctaLabel}
              </BreakthroughButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
