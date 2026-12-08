"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { BreakthroughLogo } from "./icons";
import { BreakthroughButton } from "./BreakthroughButton";
import { BREAKTHROUGH_META, NAV_LINKS } from "@/data/breakthrough";

interface BreakthroughHeaderProps {
  onOpenDiscovery: () => void;
}

export function BreakthroughHeader({
  onOpenDiscovery,
}: BreakthroughHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerMounted, setDrawerMounted] = useState(false);

  const toggleMenu = () => {
    if (!menuOpen && !drawerMounted) {
      setDrawerMounted(true);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setMenuOpen(true));
      });
      return;
    }
    setMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    let rafId = 0;

    const updateHeaderState = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 140);

      // Detect whether a light section sits beneath the top-left logo (y = 48px)
      const themedSections = document.querySelectorAll<HTMLElement>("[data-theme]");
      let light = false;
      for (const sec of themedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom >= 48) {
          light = sec.dataset.theme === "light";
          break;
        }
      }
      setIsLightSurface(light);
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateHeaderState);
    };

    if (window.scrollY > 0) {
      updateHeaderState();
    }
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const scrollToTarget = () => {
      if (href === "#contact") {
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "smooth",
        });
        return true;
      }
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
          return true;
        }
      }
      return false;
    };

    if (!scrollToTarget()) {
      setTimeout(scrollToTarget, 180);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[60] pointer-events-none">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-10 md:py-7">
          {/* Adaptive Brand Logo — clips cleanly to the coral `b` icon in the exact same position once scrolled */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#hero");
            }}
            className={`pointer-events-auto transition-colors duration-300 ${
              menuOpen
                ? "text-white"
                : isLightSurface
                ? "text-[#151314]"
                : "text-white"
            }`}
            aria-label="Breakthrough Design Group — Home"
          >
            <BreakthroughLogo
              className="h-9 w-auto md:h-11"
              compact={scrolled && !menuOpen}
            />
          </a>

          {/* Desktop Top Navigation (Visible at top of Hero, morphs into circular menu button on scroll) */}
          <nav
            aria-label="Primary Navigation"
            aria-hidden={scrolled || menuOpen}
            inert={scrolled || menuOpen ? true : undefined}
            className={`pointer-events-auto hidden lg:flex items-center gap-7 transition-all duration-300 ${
              scrolled || menuOpen
                ? "opacity-0 -translate-y-2 pointer-events-none"
                : "opacity-100 translate-y-0"
            }`}
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="group relative text-[14px] font-medium text-[#151314]/80 hover:text-[#151314] transition-colors"
              >
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <sup className="ml-0.5 text-[10px] font-semibold text-[#ff8b77]">
                    {item.count}
                  </sup>
                )}
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-0 bg-[#ff8b77] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            <a
              href={BREAKTHROUGH_META.phoneHref}
              className="ml-1 hidden xl:inline-flex items-center gap-1.5 text-[13px] font-medium text-[#444445] hover:text-[#ff8b77] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#ff8b77]" />
              {BREAKTHROUGH_META.phoneDisplay}
            </a>

            <BreakthroughButton
              variant="dark"
              onClick={onOpenDiscovery}
              className="px-4 py-2 text-[13px] font-semibold"
            >
              Book a discovery call
            </BreakthroughButton>
          </nav>
        </div>
      </header>

      {/* Floating Circular Menu / Close Button — always above the fullscreen drawer (z-[65] > z-[55]) */}
      <button
        type="button"
        onClick={toggleMenu}
        aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        className={`fixed right-6 top-5 md:right-10 md:top-6 z-[65] flex h-13 w-13 md:h-14 md:w-14 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 ${
          menuOpen
            ? "scale-100 opacity-100 pointer-events-auto bg-[#ff8b77] border-[#ff8b77] text-white hover:bg-[#f2725c]"
            : scrolled
            ? "scale-100 opacity-100 pointer-events-auto bg-white border-black/10 text-[#151314] shadow-[0_8px_30px_rgba(0,0,0,0.22)] hover:scale-105"
            : "lg:scale-75 lg:opacity-0 lg:pointer-events-none scale-100 opacity-100 pointer-events-auto bg-white border-black/10 text-[#151314] shadow-lg"
        }`}
      >
        {menuOpen ? (
          <X className="h-5 w-5 stroke-[2.25]" />
        ) : (
          <span className="flex flex-col items-center justify-center gap-[5px]">
            <span className="block h-[1.5px] w-4 bg-current rounded-full" />
            <span className="block h-[1.5px] w-4 bg-current rounded-full" />
          </span>
        )}
      </button>

      {/* Fullscreen Scaling Navigation Drawer (lazily mounted on first open to keep initial DOM minimal) */}
      {drawerMounted && (
        <div
          aria-hidden={!menuOpen}
          inert={!menuOpen ? true : undefined}
          className={`fixed inset-0 z-[55] bg-[#08080a]/97 transition-all duration-500 ${
            menuOpen
              ? "opacity-100 pointer-events-auto backdrop-blur-xl"
              : "opacity-0 pointer-events-none"
          }`}
        >
        <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pb-10 pt-28 md:px-10 md:pt-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <p className="font-mono-label mb-3 text-xs uppercase tracking-[0.2em] text-[#ff8b77]">
                Navigation
              </p>
              {NAV_LINKS.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }}
                  className={`group flex items-baseline gap-3 text-4xl font-medium tracking-tight text-white transition-all duration-500 hover:text-[#ff8b77] sm:text-5xl md:text-6xl ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className="text-xl font-medium text-[#ff8b77]">
                      ({item.count})
                    </span>
                  )}
                  <ArrowUpRight className="h-7 w-7 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 text-[#ff8b77]" />
                </a>
              ))}
            </div>

            <div className="lg:col-span-5 flex flex-col justify-end gap-8 border-t border-white/10 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-white/50">
                  Start a Conversation
                </p>
                <p className="mt-3 text-lg text-white/80 leading-relaxed">
                  Tell us where you are and where you want to go. We&apos;ll come
                  back with a clear plan and an estimate for your project.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <BreakthroughButton
                    variant="coral-light"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenDiscovery();
                    }}
                    className="px-6 py-3.5 text-sm font-semibold"
                  >
                    Book a discovery call
                  </BreakthroughButton>
                  <BreakthroughButton
                    variant="outline-light"
                    href={BREAKTHROUGH_META.phoneHref}
                    className="gap-2 px-6 py-3.5 text-sm font-medium"
                  >
                    <Phone className="h-4 w-4" />
                    {BREAKTHROUGH_META.phoneDisplay}
                  </BreakthroughButton>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60">
                <span>
                  {BREAKTHROUGH_META.brandName} — {BREAKTHROUGH_META.location}
                </span>
                <div className="flex items-center gap-5">
                  <a
                    href={BREAKTHROUGH_META.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={BREAKTHROUGH_META.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={BREAKTHROUGH_META.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      )}
    </>
  );
}
