"use client";

import React, { useRef } from "react";

export type BreakthroughButtonVariant =
  | "dark"        // Charcoal #151314 base → Coral #FF8B77 radial fill
  | "coral"       // Coral #FF8B77 base → Charcoal #151314 radial fill
  | "coral-light" // Coral #FF8B77 base → White #FFFFFF radial fill (dark text on hover, great on dark backdrops)
  | "light"       // White #FFFFFF base → Charcoal #151314 radial fill
  | "light-coral" // White #FFFFFF base → Coral #FF8B77 radial fill
  | "outline-dark"  // Light surface outline → Charcoal #151314 fill
  | "outline-light"; // Dark surface outline → White #FFFFFF fill

interface BaseProps {
  variant?: BreakthroughButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string;
  };

export type BreakthroughButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<BreakthroughButtonVariant, string> = {
  dark: "bt-btn--dark",
  coral: "bt-btn--coral",
  "coral-light": "bt-btn--coral-light",
  light: "bt-btn--light",
  "light-coral": "bt-btn--light-coral",
  "outline-dark": "bt-btn--outline-dark",
  "outline-light": "bt-btn--outline-light",
};

/**
 * Cursor-tracked directional radial liquid-fill button/link.
 * Measures exact cursor entry & exit coordinates so the circular fill expands
 * from wherever the pointer enters and collapses toward wherever it leaves.
 */
export function BreakthroughButton(props: BreakthroughButtonProps) {
  const { variant = "dark", className = "", children, ...rest } = props;
  const circleRef = useRef<HTMLSpanElement>(null);

  const updateCircleOrigin = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const circle = circleRef.current;
    if (!circle) return;

    const rect = el.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const distFromCenterPct = Math.abs(
      ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 50
    );

    circle.style.left = `${xPct.toFixed(1)}%`;
    circle.style.top = `${yPct.toFixed(1)}%`;
    circle.style.width = `${(118 + 2 * distFromCenterPct).toFixed(1)}%`;
  };

  const classes = `bt-btn ${VARIANT_CLASSES[variant]} ${className}`;

  const inner = (
    <>
      <span className="bt-btn__fill-clip" aria-hidden="true">
        <span ref={circleRef} className="bt-btn__circle" />
      </span>
      <span className="bt-btn__content">{children}</span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const anchorProps = rest as Omit<
      React.AnchorHTMLAttributes<HTMLAnchorElement>,
      "children" | "className"
    >;
    return (
      <a
        {...anchorProps}
        href={props.href}
        onMouseEnter={(e) => {
          updateCircleOrigin(e);
          anchorProps.onMouseEnter?.(e);
        }}
        onMouseLeave={(e) => {
          updateCircleOrigin(e);
          anchorProps.onMouseLeave?.(e);
        }}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  const buttonProps = rest as Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className"
  >;
  return (
    <button
      type={buttonProps.type ?? "button"}
      {...buttonProps}
      onMouseEnter={(e) => {
        updateCircleOrigin(e);
        buttonProps.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        updateCircleOrigin(e);
        buttonProps.onMouseLeave?.(e);
      }}
      className={classes}
    >
      {inner}
    </button>
  );
}
