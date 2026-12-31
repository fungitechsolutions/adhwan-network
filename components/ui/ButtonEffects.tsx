"use client";

import { useEffect } from "react";

const BUTTONS = ".btn-pill, .btn-fill";
const PULL = 0.16;

/**
 * One listener for every button on the site. Tells the CSS where the pointer
 * came in, so the colour floods from there, and pulls the button towards it.
 */
export function ButtonEffects() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current: HTMLElement | null = null;

    const mark = (el: HTMLElement, e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      el.style.setProperty("--at-x", `${e.clientX - box.left}px`);
      el.style.setProperty("--at-y", `${e.clientY - box.top}px`);
    };
    const release = (e: PointerEvent) => {
      if (!current) return;
      mark(current, e);
      current.style.removeProperty("--pull-x");
      current.style.removeProperty("--pull-y");
      current = null;
    };
    const onMove = (e: PointerEvent) => {
      const el =
        e.target instanceof Element
          ? e.target.closest<HTMLElement>(BUTTONS)
          : null;
      if (el !== current) {
        release(e);
        if (el) mark(el, e);
        current = el;
      }
      if (!el || still.matches) return;
      const box = el.getBoundingClientRect();
      const x = (e.clientX - box.left - box.width / 2) * PULL;
      const y = (e.clientY - box.top - box.height / 2) * PULL;
      el.style.setProperty("--pull-x", `${Math.max(-12, Math.min(12, x))}px`);
      el.style.setProperty("--pull-y", `${Math.max(-8, Math.min(8, y))}px`);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, []);

  return null;
}
