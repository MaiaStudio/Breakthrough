"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Calendar } from "lucide-react";
import { BreakthroughButton } from "./BreakthroughButton";
import {
  TEAM_MEMBERS,
  TESTIMONIALS_HEADER,
  TESTIMONIAL_SLIDES,
} from "@/data/breakthrough";
import {
  prefersReducedMotion,
  splitElementIntoMaskedLines,
} from "@/lib/splitMaskedLines";

type GsapInstance = typeof import("gsap").default;
type GsapTimeline = ReturnType<GsapInstance["timeline"]>;

interface TestimonialsSectionProps {
  onOpenDiscovery: () => void;
}

export function TestimonialsSection({
  onOpenDiscovery,
}: TestimonialsSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const activeIndexRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const isInitializedRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const gsapRef = useRef<GsapInstance | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeTlRef = useRef<GsapTimeline | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const linesMapRef = useRef<HTMLElement[][]>([]);

  const getGsap = useCallback(async () => {
    if (!gsapRef.current) {
      gsapRef.current = (await import("gsap")).default;
    }
    return gsapRef.current;
  }, []);

  const getSlideParts = (idx: number) => {
    const item = slideRefs.current[idx];
    if (!item) return null;
    return {
      item,
      image: item.querySelector<HTMLElement>("[data-bt-t-img]"),
      labels: Array.from(item.querySelectorAll<HTMLElement>("[data-bt-t-label]")),
      lines: linesMapRef.current[idx] || [],
    };
  };

  const applyInstantStates = useCallback(
    async (currentIdx: number) => {
      const gsap = await getGsap();
      isInitializedRef.current = true;
      slideRefs.current.forEach((item, idx) => {
        if (!item) return;
        const splitEls = Array.from(
          item.querySelectorAll<HTMLElement>("[data-bt-split-lines]")
        );
        const allLines = splitEls.flatMap((el) =>
          splitElementIntoMaskedLines(el)
        );
        linesMapRef.current[idx] = allLines;

        const isActive = idx === currentIdx;
        const img = item.querySelector<HTMLElement>("[data-bt-t-img]");
        const labels = Array.from(
          item.querySelectorAll<HTMLElement>("[data-bt-t-label]")
        );

        gsap.set(item, {
          autoAlpha: isActive ? 1 : 0,
          pointerEvents: isActive ? "auto" : "none",
        });
        gsap.set(allLines, { yPercent: isActive ? 0 : 110 });
        if (img) {
          gsap.set(img, {
            clipPath: isActive
              ? "circle(50% at 50% 50%)"
              : "circle(0% at 50% 50%)",
          });
        }
        if (labels.length) {
          gsap.set(labels, { autoAlpha: isActive ? 1 : 0 });
        }
      });
    },
    [getGsap]
  );

  const goToSlide = useCallback(
    async (targetIdx: number) => {
      const currentIdx = activeIndexRef.current;
      if (isAnimatingRef.current || targetIdx === currentIdx) return;

      const gsap = await getGsap();
      if (!isInitializedRef.current) {
        await applyInstantStates(currentIdx);
      }

      const outgoing = getSlideParts(currentIdx);
      const incoming = getSlideParts(targetIdx);
      if (!outgoing || !incoming) return;

      if (prefersReducedMotion()) {
        activeIndexRef.current = targetIdx;
        setActiveSlide(targetIdx);
        await applyInstantStates(targetIdx);
        return;
      }

      isAnimatingRef.current = true;
      setActiveSlide(targetIdx);

      // Prepare incoming slide off-mask below + collapsed circular avatar
      gsap.set(incoming.item, { autoAlpha: 1, pointerEvents: "auto" });
      gsap.set(incoming.lines, { yPercent: 110 });
      if (incoming.image) {
        gsap.set(incoming.image, { clipPath: "circle(0% at 50% 50%)" });
      }
      if (outgoing.image) {
        gsap.set(outgoing.image, { clipPath: "circle(50% at 50% 50%)" });
      }
      if (incoming.labels.length) {
        gsap.set(incoming.labels, { autoAlpha: 0 });
      }
      if (outgoing.labels.length) {
        gsap.set(outgoing.labels, { autoAlpha: 1 });
      }

      activeTlRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => {
          activeIndexRef.current = targetIdx;
          isAnimatingRef.current = false;
          activeTlRef.current = null;
        },
      });
      activeTlRef.current = tl;

      // Outgoing badges fade out + lines mask-slide UP (-110%) + avatar iris collapses to 0%
      if (outgoing.labels.length) {
        tl.to(outgoing.labels, { autoAlpha: 0, duration: 0.25, ease: "power2.out" }, 0);
      }
      tl.to(
        outgoing.lines,
        {
          yPercent: -110,
          duration: 0.6,
          ease: "power4.inOut",
          stagger: { amount: 0.25 },
        },
        0
      );
      if (outgoing.image) {
        tl.to(
          outgoing.image,
          {
            clipPath: "circle(0% at 50% 50%)",
            duration: 0.6,
            ease: "power4.inOut",
          },
          0
        );
      }

      // Incoming lines rise smoothly from below (110% -> 0%) + avatar iris opens (0% -> 50%) + badges fade in
      tl.to(
        incoming.lines,
        {
          yPercent: 0,
          duration: 0.7,
          ease: "power4.inOut",
          stagger: { amount: 0.4 },
        },
        ">-=0.3"
      );
      if (incoming.image) {
        tl.to(
          incoming.image,
          {
            clipPath: "circle(50% at 50% 50%)",
            duration: 0.75,
            ease: "power4.inOut",
          },
          "<"
        );
      }
      if (incoming.labels.length) {
        tl.to(
          incoming.labels,
          { autoAlpha: 1, duration: 0.25, ease: "power2.inOut" },
          0.5
        );
      }

      tl.set(outgoing.item, { autoAlpha: 0, pointerEvents: "none" }, ">");
    },
    [applyInstantStates, getGsap]
  );

  const restartAutoPlay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (prefersReducedMotion()) return;
    timerRef.current = setInterval(() => {
      if (
        !document.hidden &&
        isVisibleRef.current &&
        !isHoveredRef.current &&
        !isAnimatingRef.current
      ) {
        const next = (activeIndexRef.current + 1) % TESTIMONIAL_SLIDES.length;
        void goToSlide(next);
      }
    }, 5500);
  }, [goToSlide]);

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

    const nearIo = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          nearIo.disconnect();
          init();
        }
      },
      { rootMargin: "350px 0px" }
    );
    nearIo.observe(sectionEl);

    const visIo = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.1 }
    );
    visIo.observe(sectionEl);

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
    restartAutoPlay();

    return () => {
      cancelled = true;
      nearIo.disconnect();
      visIo.disconnect();
      activeTlRef.current?.kill();
      activeTlRef.current = null;
      window.removeEventListener("resize", onResize);
      if (resizeTimer) clearTimeout(resizeTimer);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [applyInstantStates, restartAutoPlay]);

  const handlePrev = () => {
    const prev =
      (activeIndexRef.current - 1 + TESTIMONIAL_SLIDES.length) %
      TESTIMONIAL_SLIDES.length;
    void goToSlide(prev);
    restartAutoPlay();
  };

  const handleNext = () => {
    const next = (activeIndexRef.current + 1) % TESTIMONIAL_SLIDES.length;
    void goToSlide(next);
    restartAutoPlay();
  };

  const handleDotClick = (idx: number) => {
    void goToSlide(idx);
    restartAutoPlay();
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      data-theme="light"
      className="relative overflow-hidden bg-[#f9f8f3] py-24 text-[#151314] md:py-32 [content-visibility:auto] [contain-intrinsic-size:auto_860px]"
    >
      {/* Subtle Warm Ambient Coral Glow behind Cards (pure radial gradient, zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,139,119,0.22) 0%, rgba(255,139,119,0.08) 40%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Top Editorial 2-Column Split */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-script text-[28px] leading-none text-[#ff8b77] md:text-[32px]">
              {TESTIMONIALS_HEADER.scriptLabel}
            </p>
            <h2 className="mt-2 max-w-[540px] text-[clamp(34px,3.9vw,56px)] font-normal leading-[1.08] tracking-[-0.03em] text-[#151314]">
              {TESTIMONIALS_HEADER.title}
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="max-w-[520px] text-[15px] leading-[1.7] text-[#444445] md:text-[16px]">
              {TESTIMONIALS_HEADER.paragraph}
            </p>
            <div className="mt-5 flex items-center gap-3.5">
              <div className="flex -space-x-2">
                {TEAM_MEMBERS.map((member) => (
                  <img
                    key={member.name}
                    src={member.avatar}
                    alt={`${member.name} — ${member.role}`}
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-9 rounded-full border-2 border-[#f9f8f3] object-cover shadow-xs"
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#151314]">
                {TESTIMONIALS_HEADER.trustedLine}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom 2-Column Split: Elevated Light CTA Card (Left ~33%) + Coral Interactive Slider Card (Right ~67%) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12">
          {/* Left Elevated Light CTA Card */}
          <div className="flex flex-col justify-between rounded-[22px] border border-black/10 bg-white p-7 shadow-[0_18px_50px_rgba(21,19,20,0.06)] md:p-9 lg:col-span-4">
            <div>
              <div className="relative inline-block">
                <img
                  src={TEAM_MEMBERS[0].avatar}
                  alt={TEAM_MEMBERS[0].name}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-full object-cover ring-2 ring-black/10"
                />
                <span className="bt-live-dot absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#22c55e] text-[#22c55e]" />
              </div>

              <h3 className="mt-6 text-[28px] font-medium leading-tight tracking-tight text-[#151314]">
                {TESTIMONIALS_HEADER.ctaCardTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#555557]">
                {TESTIMONIALS_HEADER.ctaCardBody}
              </p>
            </div>

            <div className="mt-8">
              <BreakthroughButton
                variant="dark"
                onClick={onOpenDiscovery}
                className="group gap-2.5 px-6 py-3.5 text-sm font-semibold"
              >
                <span>{TESTIMONIALS_HEADER.ctaButton}</span>
                <Calendar className="h-4 w-4 text-[#ff8b77] transition-colors group-hover:text-white" />
              </BreakthroughButton>
            </div>
          </div>

          {/* Right Breakthrough Coral Testimonial & Result Slider Card (Masked Line-Reveal + Circular Iris Transition + Locked Height) */}
          <div
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
            }}
            className="relative overflow-hidden rounded-[22px] p-7 text-white shadow-[0_24px_65px_rgba(255,139,119,0.28)] md:p-11 lg:col-span-8"
            style={{
              background:
                "linear-gradient(135deg, #ff8b77 0%, #f06d58 55%, #df5b46 100%)",
            }}
          >
            {/* Up / Down Slider Controls pinned top-right */}
            <div className="absolute right-7 top-7 z-20 flex flex-col gap-2 md:right-11 md:top-11">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#151314]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#151314]"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>

            {/* Stacked single-cell CSS grid locks card height to the tallest slide at every breakpoint */}
            <div className="grid grid-cols-1 grid-rows-1">
              {TESTIMONIAL_SLIDES.map((item, idx) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  aria-hidden={idx !== activeSlide}
                  style={{
                    opacity: idx === 0 ? 1 : 0,
                    visibility: idx === 0 ? "visible" : "hidden",
                    pointerEvents: idx === 0 ? "auto" : "none",
                  }}
                  className="col-start-1 row-start-1 flex flex-col justify-between"
                >
                  <div className="max-w-[660px] pr-14">
                    <span
                      data-bt-t-label
                      className="font-mono-label inline-block rounded-full bg-black/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-white"
                    >
                      {item.type === "testimonial"
                        ? "Verified Client Story"
                        : "Verified Client Result"}
                    </span>

                    <h3
                      data-bt-split-lines
                      className="mt-4 text-[clamp(26px,2.9vw,40px)] font-medium leading-[1.15] tracking-[-0.025em] text-white"
                    >
                      {item.heading}
                    </h3>
                  </div>

                  <div className="mt-8 flex flex-1 flex-col gap-6 sm:flex-row sm:items-start">
                    <div className="relative shrink-0">
                      <img
                        data-bt-t-img
                        src={item.avatar}
                        alt={item.authorName}
                        width={80}
                        height={80}
                        loading="lazy"
                        decoding="async"
                        className="h-20 w-20 rounded-full border-2 border-white/40 object-cover shadow-md will-change-[clip-path]"
                      />
                      <span
                        data-bt-t-label
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#151314] px-2.5 py-0.5 text-[10px] font-semibold text-white shadow"
                      >
                        {item.badge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between self-stretch">
                      <p
                        data-bt-split-lines
                        className="text-[15px] leading-[1.7] text-white/95 md:text-[16px]"
                      >
                        {item.body}
                      </p>

                      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                        <div>
                          <p
                            data-bt-split-lines
                            className="font-script text-[30px] leading-none text-white"
                          >
                            {item.authorName}
                          </p>
                          <p
                            data-bt-split-lines
                            className="mt-1 text-xs font-medium text-white/85"
                          >
                            {item.authorRole}
                          </p>
                        </div>

                        <div className="h-5 w-16" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Slide Indicator Dots pinned bottom-right */}
            <div className="absolute bottom-7 right-7 z-20 flex items-center gap-2 md:bottom-11 md:right-11">
              {TESTIMONIAL_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleDotClick(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    idx === activeSlide
                      ? "w-7 bg-white"
                      : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
