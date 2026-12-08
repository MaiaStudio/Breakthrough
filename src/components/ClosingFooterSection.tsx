"use client";

import React, { useState } from "react";
import { Check, Phone } from "lucide-react";
import {
  BREAKTHROUGH_META,
  CLOSING_CTA,
  FEATURED_MEDIA_LOGOS,
  FOOTER_COLUMNS,
  TEAM_MEMBERS,
} from "@/data/breakthrough";
import { BreakthroughLogo } from "./icons";
import { BreakthroughButton } from "./BreakthroughButton";
import { RollTextLink } from "./RollTextLink";

interface ClosingFooterSectionProps {
  onOpenDiscovery: () => void;
}

export function ClosingFooterSection({
  onOpenDiscovery,
}: ClosingFooterSectionProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      data-theme="light"
      className="relative z-0 md:sticky md:bottom-0 overflow-hidden bg-[#f2efe6] pt-10 pb-6 text-[#151314] md:pt-11 md:pb-6 [content-visibility:auto] [contain-intrinsic-size:auto_920px] md:[content-visibility:visible]"
    >
      {/* Subtle Warm Coral Top Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-24 w-full max-w-[1440px] opacity-55"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(255, 139, 119, 0.24) 0%, rgba(255, 139, 119, 0.04) 55%, rgba(242, 239, 230, 0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Top Split: Left Brand + CTA Buttons | Right Portrait + Giant Closing H2 + 4 Columns */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="flex flex-col items-start lg:col-span-4">
            <a href="#hero" className="text-[#151314]" aria-label="Back to top">
              <BreakthroughLogo className="h-9 w-auto md:h-10" />
            </a>

            <p className="mt-4 max-w-[330px] text-[14px] leading-[1.6] text-[#444445]">
              {CLOSING_CTA.paragraph}
            </p>

            <div className="mt-5 flex flex-wrap items-start gap-2.5 lg:flex-col">
              <BreakthroughButton
                variant="coral"
                onClick={onOpenDiscovery}
                className="px-6 py-3 text-sm font-semibold"
              >
                {CLOSING_CTA.primaryButton}
              </BreakthroughButton>
              <BreakthroughButton
                variant="outline-dark"
                href={BREAKTHROUGH_META.phoneHref}
                className="group gap-2 px-6 py-2.5 text-sm font-medium"
              >
                <Phone className="h-3.5 w-3.5 text-[#ff8b77] transition-colors group-hover:text-white" />
                {CLOSING_CTA.secondaryButton}
              </BreakthroughButton>
            </div>
          </div>

          {/* Right Column: Inline Portrait + Display H2 + 4 Compact Footer Columns */}
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(32px,4.1vw,60px)] font-normal leading-[1.06] tracking-[-0.035em] text-[#151314]">
              <span className="relative mr-3.5 inline-flex h-[0.9em] w-[0.9em] translate-y-[0.14em] align-baseline">
                <img
                  src={TEAM_MEMBERS[0].avatar}
                  alt={TEAM_MEMBERS[0].name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover ring-2 ring-black/10"
                />
                <span className="bt-live-dot absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-[#f2efe6] bg-[#22c55e] text-[#22c55e]" />
              </span>
              {CLOSING_CTA.headline}
            </h2>

            {/* 4-Column Footer Links (with staggered character-wave hover roll) & Newsletter */}
            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 xl:grid-cols-12">
              {/* Services */}
              <div className="xl:col-span-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6e6e72]">
                  Services
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {FOOTER_COLUMNS.services.map((service) => (
                    <li key={service}>
                      <RollTextLink
                        href="#services"
                        text={service}
                        className="text-[13px] font-medium text-[#151314]/90"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div className="xl:col-span-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6e6e72]">
                  Company
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {FOOTER_COLUMNS.company.map((item) => (
                    <li key={item.label}>
                      <RollTextLink
                        href={item.href}
                        text={item.label}
                        className="text-[13px] font-medium text-[#151314]/90"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Who we work with */}
              <div className="col-span-2 sm:col-span-1 xl:col-span-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6e6e72]">
                  Who we work with
                </h3>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {FOOTER_COLUMNS.industries.map((industry) => (
                    <li key={industry}>
                      <RollTextLink
                        href="#cases"
                        text={industry}
                        className="text-[12.5px] font-medium text-[#151314]/85"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stay in the loop Newsletter */}
              <div className="col-span-2 sm:col-span-1 xl:col-span-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6e6e72]">
                  Stay in the loop
                </h3>
                <p className="mt-3 text-[13px] leading-snug text-[#555557]">
                  Get our latest insights in your inbox.
                </p>

                {subscribed ? (
                  <div className="mt-3 flex items-center gap-2 rounded-xl border border-[#16a34a]/30 bg-[#16a34a]/10 p-2.5 text-xs font-medium text-[#15803d]">
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Subscribed to Breakthrough Insights.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="mt-3 space-y-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email"
                      aria-label="Your email address"
                      className="w-full rounded-full border border-black/15 bg-white px-4 py-2 text-[13px] text-[#151314] placeholder:text-[#6e6e72] focus:border-[#ff8b77] focus:outline-none"
                    />
                    <BreakthroughButton
                      type="submit"
                      variant="dark"
                      className="w-full px-4 py-2 text-[13px] font-semibold"
                    >
                      Subscribe
                    </BreakthroughButton>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* As Featured In Media Strip (darkened monochrome logos on light footer) */}
        <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-black/10 py-4 md:flex-row">
          <span className="font-mono-label shrink-0 text-[10px] uppercase tracking-[0.2em] text-[#6e6e72]">
            As featured in
          </span>
          <div className="flex flex-wrap items-center justify-center gap-7 md:gap-10">
            {FEATURED_MEDIA_LOGOS.map((media) => (
              <img
                key={media.name}
                src={media.src}
                alt={media.name}
                loading="lazy"
                decoding="async"
                className="h-4 w-auto max-w-[104px] object-contain brightness-0 opacity-65 transition-opacity hover:opacity-100 md:h-5"
              />
            ))}
          </div>
        </div>

        {/* Bottom Legal & Location Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-4 text-xs text-[#555557] sm:flex-row">
          <p className="inline-flex flex-wrap items-center gap-1.5 font-semibold text-[#151314]">
            <span>
              {BREAKTHROUGH_META.brandName} — {BREAKTHROUGH_META.location} ·
            </span>
            <RollTextLink
              href={BREAKTHROUGH_META.phoneHref}
              text={BREAKTHROUGH_META.phoneDisplay}
              className="font-semibold text-[#151314]"
            />
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <span>
              © {BREAKTHROUGH_META.copyrightYear} {BREAKTHROUGH_META.brandName}
            </span>
            <RollTextLink
              href="#contact"
              text="Accessibility"
              className="text-xs text-[#555557]"
            />
            <RollTextLink
              href="#contact"
              text="Privacy Policy"
              className="text-xs text-[#555557]"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
