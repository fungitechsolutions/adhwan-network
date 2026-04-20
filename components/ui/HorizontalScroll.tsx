"use client";

import { useRef, useEffect, useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────
// HorizontalScroll
// Wraps any list of children in a smooth,
// touch-friendly horizontal scroll container.
//
// Usage:
//   <HorizontalScroll>
//     {items.map(item => <Card key={item.id} {...item} />)}
//   </HorizontalScroll>
// ─────────────────────────────────────────────

interface HorizontalScrollProps {
  children: ReactNode;
  className?: string;
  /** Snap cards into place. Default: true */
  snap?: boolean;
  /** Show prev/next arrow buttons on desktop. Default: true */
  showArrows?: boolean;
  /** Gap between cards (Tailwind gap class). Default: "gap-4" */
  gap?: string;
  /** Horizontal padding so first/last card aren't flush. Default: "px-4 md:px-10" */
  padX?: string;
}

export function HorizontalScroll({
  children,
  className,
  snap = true,
  showArrows = true,
  gap = "gap-4",
  padX = "px-4 md:px-10",
}: HorizontalScrollProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Update arrow visibility on scroll
  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateArrows();
    el.addEventListener("scroll", updateArrows, { passive: true });
    const ro = new ResizeObserver(updateArrows);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      ro.disconnect();
    };
  }, []);

  // Scroll by one "page" (80% of visible width)
  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({
      left: dir === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  // Mouse drag to scroll on desktop
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDown = true;
      el.style.cursor = "grabbing";
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
    };
    const onMouseUp = () => {
      isDown = false;
      el.style.cursor = "grab";
    };
    const onMouseLeave = () => {
      isDown = false;
      el.style.cursor = "grab";
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1.5;
      el.scrollLeft = scrollLeft - walk;
    };

    el.style.cursor = "grab";
    el.addEventListener("mousedown", onMouseDown);
    el.addEventListener("mouseup", onMouseUp);
    el.addEventListener("mouseleave", onMouseLeave);
    el.addEventListener("mousemove", onMouseMove);
    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      el.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("mouseleave", onMouseLeave);
      el.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div className={cn("relative w-full group", className)}>
      {/* Left arrow */}
      {showArrows && (
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll left"
          className={cn(
            "absolute left-2 top-1/2 -translate-y-1/2 z-10",
            "hidden md:flex items-center justify-center",
            "w-10 h-10 rounded-full",
            "bg-card border border-border text-foreground",
            "shadow-md transition-all duration-200",
            "hover:bg-accent-hex hover:text-white hover:border-accent-hex",
            canScrollLeft
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none",
          )}
          style={{
            background: "var(--card)",
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
        >
          <ChevronLeft size={18} />
        </button>
      )}

      {/* Scroll track */}
      <div
        ref={trackRef}
        className={cn(
          "flex flex-row overflow-x-auto",
          gap,
          padX,
          "py-4",
          // Smooth momentum scrolling on iOS
          "[-webkit-overflow-scrolling:touch]",
          // Hide scrollbar cross-browser
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          snap && "[scroll-snap-type:x_mandatory]",
        )}
      >
        {/* Wrap each child in a snap-align div if snap is on */}
        {snap ? (
          Array.isArray(children) ? (
            (children as ReactNode[]).map((child, i) => (
              <div key={i} className="[scroll-snap-align:start] shrink-0">
                {child}
              </div>
            ))
          ) : (
            <div className="[scroll-snap-align:start] shrink-0">{children}</div>
          )
        ) : (
          children
        )}
      </div>

      {/* Right arrow */}
      {showArrows && (
        <button
          onClick={() => scroll("right")}
          aria-label="Scroll right"
          className={cn(
            "absolute right-2 top-1/2 -translate-y-1/2 z-10",
            "hidden md:flex items-center justify-center",
            "w-10 h-10 rounded-full",
            "bg-card border border-border text-foreground",
            "shadow-md transition-all duration-200",
            "hover:bg-accent-hex hover:text-white hover:border-accent-hex",
            canScrollRight
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none",
          )}
          style={{
            background: "var(--card)",
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
        >
          <ChevronRight size={18} />
        </button>
      )}

      {/* Scroll progress dots (mobile) */}
      <ScrollDots trackRef={trackRef} />
    </div>
  );
}

// ─────────────────────────────────────────────
// Scroll progress dots — mobile only
// ─────────────────────────────────────────────
function ScrollDots({
  trackRef,
}: {
  trackRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [progress, setProgress] = useState(0); // 0–1

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="flex md:hidden justify-center gap-1.5 mt-3">
      {[0, 0.25, 0.5, 0.75, 1].map((step) => {
        const active = Math.abs(progress - step) < 0.15;
        return (
          <div
            key={step}
            className="rounded-full transition-all duration-300"
            style={{
              width: active ? "20px" : "6px",
              height: "6px",
              background: active ? "var(--accent-hex)" : "var(--border)",
            }}
          />
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// Minimal inline icons (no extra dep needed)
// ─────────────────────────────────────────────
function ChevronLeft({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}
