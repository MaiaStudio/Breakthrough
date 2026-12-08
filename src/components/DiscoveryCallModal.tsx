"use client";

import React, { useEffect, useState } from "react";
import { Check, Phone, X } from "lucide-react";
import { BREAKTHROUGH_META, TEAM_MEMBERS } from "@/data/breakthrough";
import { BreakthroughButton } from "./BreakthroughButton";

interface DiscoveryCallModalProps {
  open: boolean;
  initialPillar?: string;
  onClose: () => void;
}

const PILLARS = ["Discover", "Build", "Grow", "Full Platform Redesign"];

export function DiscoveryCallModal({
  open,
  initialPillar,
  onClose,
}: DiscoveryCallModalProps) {
  const [selectedPillar, setSelectedPillar] = useState(
    initialPillar || "Full Platform Redesign"
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSelectedPillar(initialPillar || "Full Platform Redesign");
      setSubmitted(false);
    }
  }, [open, initialPillar]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-center justify-center bg-[#08080a]/80 p-4 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] ${
        open
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      inert={!open ? true : undefined}
      aria-labelledby="discovery-modal-title"
    >
      <div
        className={`relative w-full max-w-[540px] rounded-[24px] border border-white/12 bg-[#111113] p-7 text-white shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] md:p-9 ${
          open
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-6 scale-[0.97] opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          tabIndex={open ? 0 : -1}
          aria-label="Close discovery call form"
          className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:bg-[#ff8b77] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        <div
          style={{ transitionDelay: open ? "60ms" : "0ms" }}
          className={`flex items-center gap-3.5 transition-all duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <img
            src={TEAM_MEMBERS[0].avatar}
            alt={TEAM_MEMBERS[0].name}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-[#ff8b77]/50"
          />
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#ff8b77]">
              Free Discovery Meeting
            </p>
            <h3 id="discovery-modal-title" className="text-xl font-semibold">
              Book your discovery call
            </h3>
          </div>
        </div>

        {submitted ? (
          <div className="mt-7 rounded-2xl border border-[#4ade80]/30 bg-[#4ade80]/10 p-6 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#4ade80] text-black">
              <Check className="h-5 w-5" />
            </div>
            <h4 className="mt-4 text-lg font-semibold text-white">
              We&apos;ve received your request!
            </h4>
            <p className="mt-2 text-sm text-white/75">
              Tison and the Breakthrough team in Syracuse will reach out within
              one business day with a clear plan and next steps.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-5 cursor-pointer rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#151314] hover:bg-[#ff8b77] hover:text-white transition-colors"
            >
              Back to site
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ transitionDelay: open ? "120ms" : "0ms" }}
            className={`mt-6 space-y-4 transition-all duration-500 ease-[cubic-bezier(0.625,0.05,0,1)] ${
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
          >
            <div>
              <label className="font-mono-label block text-[11px] uppercase tracking-[0.16em] text-white/55">
                What can we help you with?
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PILLARS.map((pillar) => (
                  <button
                    key={pillar}
                    type="button"
                    tabIndex={open ? 0 : -1}
                    onClick={() => setSelectedPillar(pillar)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selectedPillar === pillar
                        ? "bg-[#ff8b77] text-white"
                        : "border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35"
                    }`}
                  >
                    {pillar}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                aria-label="Your name"
                required
                tabIndex={open ? 0 : -1}
                placeholder="Your name"
                className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#ff8b77] focus:outline-none"
              />
              <input
                type="email"
                name="email"
                aria-label="Work email"
                required
                tabIndex={open ? 0 : -1}
                placeholder="Work email"
                className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#ff8b77] focus:outline-none"
              />
            </div>

            <input
              type="text"
              name="organization"
              aria-label="Organization and website URL"
              tabIndex={open ? 0 : -1}
              placeholder="Organization & website URL"
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#ff8b77] focus:outline-none"
            />

            <textarea
              name="goals"
              aria-label="Project goals"
              rows={3}
              tabIndex={open ? 0 : -1}
              placeholder="Tell us where you are and where you want to go..."
              className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#ff8b77] focus:outline-none"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <a
                href={BREAKTHROUGH_META.phoneHref}
                tabIndex={open ? 0 : -1}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/65 hover:text-[#ff8b77] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#ff8b77]" />
                Or call {BREAKTHROUGH_META.phoneDisplay}
              </a>

              <BreakthroughButton
                type="submit"
                variant="coral-light"
                tabIndex={open ? 0 : -1}
                className="px-7 py-3 text-sm font-semibold"
              >
                Request discovery call
              </BreakthroughButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
