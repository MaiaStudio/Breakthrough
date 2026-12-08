"use client";

import React, { useEffect, useState } from "react";

let pointerActivated = false;
const listeners = new Set<() => void>();
let bound = false;

function subscribePointer(cb: () => void) {
  if (pointerActivated) return () => {};
  listeners.add(cb);
  if (!bound && typeof window !== "undefined") {
    bound = true;
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerActivated = true;
      window.removeEventListener("pointermove", onPointer);
      listeners.forEach((fn) => fn());
      listeners.clear();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
  }
  return () => {
    listeners.delete(cb);
  };
}

interface RollTextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  text: string;
}

/**
 * Staggered character-wave vertical roll link for footer navigation.
 * Renders a lightweight single text node on initial load/mobile (avoiding 350+
 * extra DOM spans during SSR & hydration) and upgrades seamlessly to the
 * staggered character-wave hover roll on first desktop mouse movement.
 */
export function RollTextLink({
  text,
  className = "",
  ...rest
}: RollTextLinkProps) {
  const [enhanced, setEnhanced] = useState(pointerActivated);

  useEffect(() => {
    if (enhanced) return;
    return subscribePointer(() => setEnhanced(true));
  }, [enhanced]);

  if (!enhanced) {
    return (
      <a
        {...rest}
        className={`bt-roll-link hover:text-[#ff8b77] ${className}`}
      >
        {text}
      </a>
    );
  }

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
