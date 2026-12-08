"use client";

import React, { useEffect, useRef } from "react";
import { APPROACH_HEADER, SERVICE_PILLARS } from "@/data/breakthrough";
import { prefersReducedMotion } from "@/lib/splitMaskedLines";
import { DiscoverWireframeSvg, GrowChartSvg } from "./icons";
import { BreakthroughButton } from "./BreakthroughButton";

interface ApproachServicesSectionProps {
  onOpenDiscovery: (pillar?: string) => void;
}

export function ApproachServicesSection({
  onOpenDiscovery,
}: ApproachServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const motionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bounceRefs = useRef<(HTMLDivElement | null)[]>([]);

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

      const activeBounces = new Set<gsap.core.Timeline>();

      const triggerSpringBounce = (el: HTMLDivElement | null) => {
        if (!el) return;
        const w = el.offsetWidth || 440;
        const h = el.offsetHeight || 580;
        const impulse = 24;
        const scaleX = (w + impulse) / w;
        const scaleY = (h - impulse * 0.34) / h;

        gsap.killTweensOf(el);
        const tl = gsap
          .timeline({
            onComplete: () => {
              activeBounces.delete(tl);
            },
          })
          .to(el, {
            scaleX,
            scaleY,
            duration: 0.1,
            ease: "power1.out",
          })
          .to(el, {
            scaleX: 1,
            scaleY: 1,
            duration: 1.0,
            ease: "elastic.out(1, 0.3)",
          });
        activeBounces.add(tl);
      };

      const mm = gsap.matchMedia();

      const setupStackAnimations = (isDesktop: boolean) => {
        const slots = slotRefs.current.filter(Boolean) as HTMLDivElement[];
        if (slots.length < 3) return;

        const stickyTop = parseFloat(getComputedStyle(slots[0]).top) || 104;
        const getSpreadX = () =>
          isDesktop
            ? Math.min(370, Math.max(255, window.innerWidth * 0.255))
            : 0;

        const targets = isDesktop
          ? [
              { x: () => -getSpreadX(), y: 0, rotate: -3.8 },
              { x: () => 0, y: -10, rotate: 1.6 },
              { x: () => getSpreadX(), y: 12, rotate: 4.2 },
            ]
          : [
              { x: () => 0, y: 0, rotate: -2.2 },
              { x: () => 0, y: 8, rotate: 1.5 },
              { x: () => 0, y: 16, rotate: 2.6 },
            ];

        slots.forEach((slot, idx) => {
          const motionEl = motionRefs.current[idx];
          const bounceEl = bounceRefs.current[idx];
          if (!motionEl || !bounceEl) return;

          gsap.set(motionEl, { x: 0, y: 0, rotate: 0 });
          gsap.set(bounceEl, { scaleX: 1, scaleY: 1 });

          gsap.to(motionEl, {
            x: targets[idx].x,
            y: targets[idx].y,
            rotate: targets[idx].rotate,
            ease: "power1.in",
            scrollTrigger: {
              trigger: slot,
              start: "top 78%",
              end: `top-=${stickyTop} top`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          ScrollTrigger.create({
            trigger: slot,
            start: `top-=${stickyTop} top`,
            onEnter: () => triggerSpringBounce(bounceEl),
          });
        });
      };

      mm.add("(min-width: 1024px)", () => {
        setupStackAnimations(true);
      });

      mm.add("(max-width: 1023px)", () => {
        setupStackAnimations(false);
      });

      cleanup = () => {
        activeBounces.forEach((tl) => tl.kill());
        activeBounces.clear();
        mm.revert();
      };
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          io.disconnect();
          initGsap();
        }
      },
      { rootMargin: "500px 0px" }
    );
    io.observe(sectionEl);

    return () => {
      cancelled = true;
      io.disconnect();
      cleanup?.();
    };
  }, []);

  const [discover, build, grow] = SERVICE_PILLARS;

  return (
    <section
      id="services"
      ref={sectionRef}
      data-theme="dark"
      className="relative bg-black pt-24 pb-28 text-white md:pt-36 md:pb-36"
    >
      {/* Approach Intro Header */}
      <div className="mx-auto max-w-[1440px] px-6 text-center md:px-10">
        <p className="font-mono-label text-xs font-medium uppercase tracking-[0.24em] text-[#ff8b77]">
          {APPROACH_HEADER.eyebrow}
        </p>
        <h2 className="mx-auto mt-5 max-w-[820px] text-[clamp(42px,7.2vw,104px)] font-normal leading-[1.02] tracking-[-0.04em] text-white">
          {APPROACH_HEADER.title}
        </h2>
        <p className="mx-auto mt-6 max-w-[620px] text-[15px] leading-[1.7] text-[#a8a7a6] md:text-[17px]">
          {APPROACH_HEADER.subtitle}
        </p>
      </div>

      {/* Scroll-Synced Sticky Card Stack: Each card starts centered, glides to its fan slot, and bounces with spring physics when locking */}
      <div className="relative mx-auto mt-16 max-w-[1440px] px-6 md:mt-24 md:px-10">
        <div className="relative flex flex-col items-center">
          {/* CARD 1 SLOT: DISCOVER — starts centered, glides left + tilts -3.8deg, springs on lock */}
          <div
            ref={(el) => {
              slotRefs.current[0] = el;
            }}
            className="pointer-events-none sticky top-[96px] md:top-[112px] z-10 flex w-full justify-center"
          >
            <div
              ref={(el) => {
                motionRefs.current[0] = el;
              }}
              className="w-full max-w-[400px] sm:max-w-[430px] xl:max-w-[460px] will-change-transform"
            >
              <div
                ref={(el) => {
                  bounceRefs.current[0] = el;
                }}
                className="pointer-events-auto relative flex min-h-[550px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#ff8b77] p-8 text-center text-white shadow-[0_30px_80px_rgba(0,0,0,0.48)] md:min-h-[590px] md:p-10 will-change-transform"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                    {discover.label}
                  </span>
                  <h3 className="mt-5 text-[clamp(44px,4.8vw,74px)] font-medium leading-none tracking-[-0.03em] text-white">
                    {discover.title}
                  </h3>
                  <p className="mt-5 max-w-[360px] text-[15px] leading-[1.6] text-white/95">
                    {discover.description}
                  </p>
                </div>

                <div className="pointer-events-none relative -mx-4 my-2 h-44 opacity-90">
                  <DiscoverWireframeSvg />
                </div>

                <div className="relative z-10 flex flex-col items-center">
                  <BreakthroughButton
                    variant="light"
                    onClick={() => onOpenDiscovery("Discover")}
                    className="px-6 py-3.5 text-sm font-semibold shadow-lg"
                  >
                    {discover.ctaLabel}
                  </BreakthroughButton>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll runway between Card 1 and Card 2 (separate spacer keeps Card 1 locked until Card 3 finishes) */}
          <div className="h-[220px] w-full md:h-[300px]" aria-hidden="true" />

          {/* CARD 2 SLOT: BUILD — rises from below centered, settles center + tilts +1.6deg, springs on lock */}
          <div
            ref={(el) => {
              slotRefs.current[1] = el;
            }}
            className="pointer-events-none sticky top-[96px] md:top-[112px] z-20 flex w-full justify-center"
          >
            <div
              ref={(el) => {
                motionRefs.current[1] = el;
              }}
              className="w-full max-w-[400px] sm:max-w-[430px] xl:max-w-[460px] will-change-transform"
            >
              <div
                ref={(el) => {
                  bounceRefs.current[1] = el;
                }}
                className="pointer-events-auto relative flex min-h-[550px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#e5dbc7] p-8 text-center text-[#151314] shadow-[0_34px_90px_rgba(0,0,0,0.58)] md:min-h-[590px] md:p-10 will-change-transform"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <span className="inline-block rounded-full bg-[#151314] px-4 py-1.5 text-xs font-medium text-white">
                    {build.label}
                  </span>
                  <h3 className="mt-5 text-[clamp(44px,4.8vw,74px)] font-medium leading-none tracking-[-0.03em] text-[#151314]">
                    {build.title}
                  </h3>
                  <p className="mt-5 max-w-[360px] text-[15px] leading-[1.6] text-[#2a2726]">
                    {build.description}
                  </p>
                </div>

                {/* Real Breakthrough Platform UI Browser Preview */}
                <div className="relative -mx-2 mt-5 overflow-hidden rounded-xl border border-black/15 bg-[#151314] shadow-xl">
                  <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#1e1d1f] px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#ff8b77]" />
                    <span className="h-2 w-2 rounded-full bg-[#f8cb47]" />
                    <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
                    <span className="ml-2 font-mono-label text-[9px] text-white/45">
                      portal.breakthroughdesign.com
                    </span>
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/breakthrough/images/case-pharma-portal-ui.png"
                      alt="Custom healthcare ecommerce portal built by Breakthrough"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="relative z-10 -mt-5 flex justify-center">
                  <BreakthroughButton
                    variant="light"
                    onClick={() => onOpenDiscovery("Build")}
                    className="px-6 py-3.5 text-sm font-semibold shadow-xl"
                  >
                    {build.ctaLabel}
                  </BreakthroughButton>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll runway between Card 2 and Card 3 */}
          <div className="h-[220px] w-full md:h-[300px]" aria-hidden="true" />

          {/* CARD 3 SLOT: GROW — rises from below centered, glides right + tilts +4.2deg, springs on lock */}
          <div
            ref={(el) => {
              slotRefs.current[2] = el;
            }}
            className="pointer-events-none sticky top-[96px] md:top-[112px] z-30 flex w-full justify-center"
          >
            <div
              ref={(el) => {
                motionRefs.current[2] = el;
              }}
              className="w-full max-w-[400px] sm:max-w-[430px] xl:max-w-[460px] will-change-transform"
            >
              <div
                ref={(el) => {
                  bounceRefs.current[2] = el;
                }}
                className="pointer-events-auto relative flex min-h-[550px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/12 bg-[#151314] p-8 text-center text-white shadow-[0_38px_100px_rgba(0,0,0,0.68)] md:min-h-[590px] md:p-10 will-change-transform"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <span className="inline-block rounded-full border border-white/12 bg-white/[0.08] px-4 py-1.5 text-xs font-medium text-white/90">
                    {grow.label}
                  </span>
                  <h3 className="mt-5 text-[clamp(44px,4.8vw,74px)] font-medium leading-none tracking-[-0.03em] text-white">
                    {grow.title}
                  </h3>
                  <p className="mt-5 max-w-[360px] text-[15px] leading-[1.6] text-white/80">
                    {grow.description}
                  </p>
                </div>

                <div className="pointer-events-none relative -mx-8 mt-4 h-48">
                  <GrowChartSvg />
                </div>

                <div className="relative z-10 -mt-10 flex justify-center">
                  <BreakthroughButton
                    variant="light-coral"
                    onClick={() => onOpenDiscovery("Grow")}
                    className="px-6 py-3.5 text-sm font-semibold shadow-xl"
                  >
                    {grow.ctaLabel}
                  </BreakthroughButton>
                </div>
              </div>
            </div>
          </div>

          {/* Brief hold runway so all 3 locked cards stay aligned together cleanly at the bottom of the stack */}
          <div className="h-[140px] w-full md:h-[180px]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
