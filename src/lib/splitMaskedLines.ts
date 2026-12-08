/**
 * Shared client-side animation & DOM utilities for Breakthrough Design Group.
 */

/**
 * Safely returns whether the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Splits a text element into visual wrapped lines, each wrapped inside an
 * overflow-hidden mask with an inner `.bt-c-line` span for masked yPercent reveals.
 *
 * Uses DOM node creation (`createElement` + `textContent`) rather than `innerHTML`
 * to guarantee zero XSS surface and safe handling of special characters.
 */
export function splitElementIntoMaskedLines(el: HTMLElement): HTMLElement[] {
  const original = el.dataset.btOriginalText ?? el.textContent ?? "";
  if (!el.dataset.btOriginalText) {
    el.dataset.btOriginalText = original;
  }

  const words = original.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  const measureFrag = document.createDocumentFragment();
  const wordSpans: HTMLSpanElement[] = [];

  words.forEach((word, index) => {
    if (index > 0) {
      measureFrag.appendChild(document.createTextNode(" "));
    }
    const span = document.createElement("span");
    span.style.display = "inline-block";
    span.textContent = word;
    wordSpans.push(span);
    measureFrag.appendChild(span);
  });

  el.replaceChildren(measureFrag);

  const lines: string[][] = [];
  let currentTop: number | null = null;

  for (const span of wordSpans) {
    const top = Math.round(span.getBoundingClientRect().top);
    if (currentTop === null || Math.abs(top - currentTop) > 4) {
      lines.push([span.textContent || ""]);
      currentTop = top;
    } else {
      lines[lines.length - 1].push(span.textContent || "");
    }
  }

  const finalFrag = document.createDocumentFragment();
  const lineEls: HTMLElement[] = [];

  for (const lineWords of lines) {
    const mask = document.createElement("span");
    mask.style.display = "block";
    mask.style.overflow = "hidden";
    mask.style.paddingBottom = "0.08em";
    mask.style.marginBottom = "-0.08em";

    const inner = document.createElement("span");
    inner.className = "bt-c-line";
    inner.style.display = "block";
    inner.textContent = lineWords.join(" ");

    mask.appendChild(inner);
    finalFrag.appendChild(mask);
    lineEls.push(inner);
  }

  el.replaceChildren(finalFrag);
  return lineEls;
}
