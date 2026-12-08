"use client";

import React from "react";

interface RollTextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text: string;
}

/**
 * Staggered character-wave vertical roll link for footer navigation.
 * Groups characters by word so multi-word links wrap naturally while each
 * character rolls up -1.3em in a wave on hover, revealing the coral duplicate.
 */
export function RollTextLink({
  text,
  className = "",
  ...rest
}: RollTextLinkProps) {
  const words = text.split(" ");
  let runningIdx = 0;

  return (
    <a {...rest} className={`bt-roll-link ${className}`}>
      <span className="sr-only">{text}</span>
      <span
        className="inline-flex flex-wrap items-center gap-x-[0.28em]"
        aria-hidden="true"
      >
        {words.map((word, wIdx) => (
          <span
            key={wIdx}
            className="inline-flex overflow-hidden leading-[1.35]"
          >
            {Array.from(word).map((char, cIdx) => {
              const delay = Math.min(runningIdx * 12, 240);
              runningIdx++;
              return (
                <span
                  key={cIdx}
                  className="bt-roll-link__char"
                  style={{ transitionDelay: `${delay}ms` }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </a>
  );
}
