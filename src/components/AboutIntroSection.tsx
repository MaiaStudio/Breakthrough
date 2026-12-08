"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_CONTENT, CASE_STUDIES, TEAM_MEMBERS } from "@/data/breakthrough";
import { prefersReducedMotion } from "@/lib/splitMaskedLines";
import { BreakthroughButton } from "./BreakthroughButton";

interface AboutIntroSectionProps {
  onOpenDiscovery: () => void;
}

export function AboutIntroSection({ onOpenDiscovery }: AboutIntroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const statsWrapRef = useRef<HTMLDivElement>(null);
  const [frameIdx, setFrameIdx] = useState(0);
  const [counts, setCounts] = useState<number[]>(() =>
    ABOUT_CONTENT.stats.map(() => 0)
  );

  // Looping GIF-like sequence cycling through all 6 case study images (pauses when offscreen or tab hidden)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = sectionRef.current;
    if (!el) return;

    let visible = false;
    let timer: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (timer || document.hidden || !visible) return;
      timer = setInterval(() => {
        setFrameIdx((prev) => (prev + 1) % CASE_STUDIES.length);
      }, 480);
    };

    const stop = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Scroll-scrubbed blur-to-sharp headline + viewport count-up for stats (lazy-loads GSAP near viewport)
  useEffect(() => {
    if (prefersReducedMotion()) {
      setCounts(ABOUT_CONTENT.stats.map((s) => s.target));
      return;
    }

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

      let countTween: gsap.core.Tween | null = null;

      const ctx = gsap.context(() => {
        const targets = wordsRef.current.filter(Boolean);
        if (targets.length && sectionRef.current) {
          gsap.fromTo(
            targets,
            {
              filter: "blur(8px)",
              opacity: 0.24,
            },
            {
              filter: "blur(0px)",
              opacity: 1,
              stagger: 0.08,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
                end: "center 48%",
                scrub: 0.6,
              },
            }
          );
        }

        if (statsWrapRef.current) {
          ScrollTrigger.create({
            trigger: statsWrapRef.current,
            start: "top 88%",
            once: true,
            onEnter: () => {
              const proxy = { v0: 0, v1: 0, v2: 0 };
              countTween = gsap.to(proxy, {
                v0: ABOUT_CONTENT.stats[0].target,
                v1: ABOUT_CONTENT.stats[1].target,
                v2: ABOUT_CONTENT.stats[2].target,
                duration: 1.6,
                ease: "power3.out",
                onUpdate: () => {
                  setCounts([
                    Math.round(proxy.v0),
                    Math.round(proxy.v1),
                    Math.round(proxy.v2),
                  ]);
                },
              });
            },
          });
        }
      }, sectionRef);

      cleanup = () => {
        countTween?.kill();
        ctx.revert();
      };
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          initGsap();
        }
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(sectionEl);

    return () => {
      cancelled = true;
      io.disconnect();
      cleanup?.();
    };
  }, []);

  const wordsBefore = ABOUT_CONTENT.headlineBefore.split(" ");
  const wordsAfter = ABOUT_CONTENT.headlineAfter.split(" ");
  let wordCounter = 0;

  return (
    <section
      id="about"
      ref={sectionRef}
      data-theme="light"
      className="relative overflow-x-clip bg-[#f9f8f3] pt-24 pb-20 text-[#151314] md:pt-36 md:pb-28 [content-visibility:auto] [contain-intrinsic-size:auto_680px]"
    >
      {/* Subtle Curved Dotted Orbital Arc Decoration */}
      <svg
        viewBox="0 0 640 820"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[780px] w-[540px] opacity-35"
      >
        <path
          d="M-60 40 C 260 110, 420 420, 260 790"
          stroke="#151314"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeDasharray="2 16"
          strokeLinecap="round"
        />
        <path
          d="M-120 120 C 170 200, 310 470, 175 810"
          stroke="#151314"
          strokeOpacity="0.14"
          strokeWidth="1.5"
          strokeDasharray="2 18"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Scroll-Scrubbed Blur-to-Sharp Giant Display Headline with Looping Case-Study Reel Pill (2.5x hover zoom) */}
        <h2 className="mx-auto max-w-[1220px] text-center text-[clamp(36px,5.6vw,82px)] font-normal leading-[1.08] tracking-[-0.035em] text-[#151314]">
          {wordsBefore.map((word, idx) => {
            const i = wordCounter++;
            return (
              <span
                key={`b-${idx}`}
                ref={(el) => {
                  if (el) wordsRef.current[i] = el;
                }}
                className="mr-[0.26em] inline-block will-change-[filter,opacity]"
              >
                {word}
              </span>
            );
          })}

          {/* Inline Looping Case-Study Sequence Pill with 2.5x Hover Upscale */}
          <span
            aria-hidden="true"
            className="relative z-20 mr-[0.26em] inline-flex h-[0.82em] w-[1.52em] translate-y-[0.12em] cursor-pointer items-center justify-center overflow-hidden rounded-full border border-black/15 bg-[#151314] align-baseline shadow-md transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:z-40 hover:scale-[2.5] hover:shadow-[0_24px_60px_rgba(21,19,20,0.34)]"
          >
            {CASE_STUDIES.map((study, idx) => (
              <img
                key={study.id}
                src={study.image}
                alt=""
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover ${
                  study.imagePosition ?? "object-center"
                } ${idx === frameIdx ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </span>

          {wordsAfter.map((word, idx) => {
            const i = wordCounter++;
            const isLast = idx === wordsAfter.length - 1;
            return (
              <span
                key={`a-${idx}`}
                ref={(el) => {
                  if (el) wordsRef.current[i] = el;
                }}
                className={`${
                  isLast ? "" : "mr-[0.26em]"
                } inline-block will-change-[filter,opacity]`}
              >
                {word}
              </span>
            );
          })}
        </h2>

        {/* Indented Editorial H3 Paragraph + Animated Count-Up Stats + Meet the Team Pill */}
        <div className="mt-14 md:mt-20 md:ml-[21%] max-w-[780px]">
          <h3 className="text-[clamp(21px,2.35vw,34px)] font-normal leading-[1.35] tracking-[-0.02em] text-[#151314]">
            {ABOUT_CONTENT.paragraph}
          </h3>

          {/* Verified Breakthrough Micro-Stats with Viewport Count-Up */}
          <div
            ref={statsWrapRef}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-y border-black/10 py-5"
          >
            {ABOUT_CONTENT.stats.map((stat, idx) => (
              <div key={stat.label} className="flex items-baseline gap-2.5">
                <span className="tabular-nums text-2xl font-semibold tracking-tight text-[#ff8b77] md:text-[28px]">
                  {counts[idx]}
                  {stat.suffix}
                </span>
                <span className="text-sm font-medium text-[#444445]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Black Pill CTA with Overlapping Real Team Portraits */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <BreakthroughButton
              variant="dark"
              onClick={onOpenDiscovery}
              className="group gap-4 py-2.5 pl-2.5 pr-6 text-[15px] font-medium shadow-lg"
            >
              <span className="flex -space-x-2.5">
                {TEAM_MEMBERS.map((member) => (
                  <img
                    key={member.name}
                    src={member.avatar}
                    alt={member.name}
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-9 rounded-full border-2 border-[#151314] object-cover transition-colors group-hover:border-[#ff8b77]"
                  />
                ))}
              </span>
              <span>{ABOUT_CONTENT.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </BreakthroughButton>

            <span className="text-xs font-medium text-[#555557]">
              Syracuse, NY · Independent since 2003
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
