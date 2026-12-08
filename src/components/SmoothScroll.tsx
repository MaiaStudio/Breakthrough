"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/splitMaskedLines";

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let started = false;
    let cleanup: (() => void) | undefined;

    const initSmoothScroll = async () => {
      if (started || cancelled) return;
      started = true;
      detachTriggers();

      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    };

    const detachTriggers = () => {
      window.removeEventListener("wheel", initSmoothScroll);
      window.removeEventListener("touchstart", initSmoothScroll);
      window.removeEventListener("keydown", initSmoothScroll);
    };

    window.addEventListener("wheel", initSmoothScroll, {
      passive: true,
      once: true,
    });
    window.addEventListener("touchstart", initSmoothScroll, {
      passive: true,
      once: true,
    });
    window.addEventListener("keydown", initSmoothScroll, {
      passive: true,
      once: true,
    });

    return () => {
      cancelled = true;
      detachTriggers();
      cleanup?.();
    };
  }, []);

  return null;
}
