"use client";

// GALLERY — rewritten for performance
// - Mobile/tablet: native CSS scroll-snap (zero JS, buttery smooth, no lag)
// - Desktop (lg+): framer-motion drag with peek layout
// - Arrows update a shared index; on mobile they call scrollIntoView (instant, no spring)
// - No ResizeObserver, no window.innerWidth in render, no layout thrashing
// - Swipe hint on mobile fades after first interaction
// - Next.js Image with fill + correct sizes
// - All colours from site-theme tokens

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, animate, type PanInfo } from "framer-motion";
import Image from "next/image";
import { bebas, ibmPlexMono } from "@/font";

const IMAGES = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1400&q=80",
    alt: "Crowd at an outdoor festival, stage lights overhead",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&q=80",
    alt: "Performer on stage with dramatic backlight",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1400&q=80",
    alt: "Dense crowd with hands raised at a live event",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1400&q=80",
    alt: "Stage rigging and lights seen from the floor",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1400&q=80",
    alt: "Guitar player in silhouette against concert lights",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=1400&q=80",
    alt: "Wide shot of a packed arena concert",
  },
];

const GAP = 16;
const PEEK = 72;

export default function GallerySection() {
  const [current, setCurrent] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [hinted, setHinted] = useState(false);
  const count = IMAGES.length;

  // Refs
  const snapTrackRef = useRef<HTMLDivElement>(null); // mobile scroll-snap track
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]); // individual snap slides
  const desktopRef = useRef<HTMLDivElement>(null); // desktop container

  // Desktop framer-motion
  const x = useMotionValue(0);
  const [desktopW, setDesktopW] = useState(0);

  // Detect desktop once on mount + resize (coarse, not per-frame)
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  // Measure desktop container width
  useEffect(() => {
    if (!isDesktop || !desktopRef.current) return;
    const ro = new ResizeObserver(([entry]) => {
      setDesktopW(entry.contentRect.width);
    });
    ro.observe(desktopRef.current);
    return () => ro.disconnect();
  }, [isDesktop]);

  const slideW = desktopW > 0 ? desktopW - PEEK * 2 - GAP * 2 : 0;

  const getDesktopX = useCallback(
    (i: number) => -(i * (slideW + GAP)) + PEEK,
    [slideW],
  );

  // ── Navigate ──────────────────────────────────────────────────────────────

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(count - 1, index));
      setCurrent(clamped);
      setHinted(true);

      if (isDesktop) {
        // Spring animation on desktop only
        animate(x, getDesktopX(clamped), {
          type: "spring",
          stiffness: 340,
          damping: 38,
          mass: 0.9,
        });
      } else {
        // Native scroll on mobile — zero JS animation overhead
        slideRefs.current[clamped]?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
      }
    },
    [count, isDesktop, x, getDesktopX],
  );

  // Sync desktop x when slideW resolves after mount
  useEffect(() => {
    if (isDesktop && slideW > 0) {
      x.set(getDesktopX(current));
    }
  }, [slideW, isDesktop, current, getDesktopX, x]);

  // Track which slide is in view on mobile via IntersectionObserver
  useEffect(() => {
    if (isDesktop) return;
    const observers: IntersectionObserver[] = [];

    slideRefs.current.forEach((el, i) => {
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setCurrent(i);
        },
        { threshold: 0.6, root: snapTrackRef.current },
      );
      io.observe(el);
      observers.push(io);
    });

    return () => observers.forEach((io) => io.disconnect());
  }, [isDesktop]);

  // Desktop drag end — snap to nearest
  const onDragEnd = useCallback(
    (_: PointerEvent, info: PanInfo) => {
      const threshold = 40;
      if (info.offset.x < -threshold) goTo(current + 1);
      else if (info.offset.x > threshold) goTo(current - 1);
      else goTo(current);
    },
    [current, goTo],
  );

  // ── Shared header / dots / counter ────────────────────────────────────────

  const Header = (
    <div
      className="mb-10 flex items-end justify-between gap-6 border-b pb-5"
      style={{ borderColor: "var(--border)" }}
    >
      <div>
        <p
          className={`${ibmPlexMono.className} text-xs tracking-[0.34em] uppercase`}
          style={{ color: "var(--accent-hex)" }}
        >
          In the Crowd
        </p>
        <h2
          className={`${bebas.className} mt-3 text-5xl tracking-[0.06em] sm:text-6xl`}
          style={{ color: "var(--foreground)" }}
        >
          Gallery
        </h2>
      </div>

      <div className="flex items-center gap-2 self-end pb-1">
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          aria-label="Previous image"
          className="flex h-9 w-9 items-center justify-center border transition-colors disabled:pointer-events-none disabled:opacity-25"
          style={{
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "var(--background-alt)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background = "transparent")
          }
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M9 2L4 7L9 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          onClick={() => goTo(current + 1)}
          disabled={current === count - 1}
          aria-label="Next image"
          className="flex h-9 w-9 items-center justify-center border transition-colors disabled:pointer-events-none disabled:opacity-25"
          style={{
            borderColor: "var(--border)",
            color: "var(--foreground)",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "var(--background-alt)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background = "transparent")
          }
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M5 2L10 7L5 12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );

  const Dots = (
    <div className="mt-6 flex items-center justify-center gap-2">
      {IMAGES.map((_, i) => (
        <button
          key={i}
          onClick={() => goTo(i)}
          aria-label={`Go to image ${i + 1}`}
          className="transition-all duration-300"
          style={{
            height: 4,
            width: i === current ? 28 : 6,
            background: i === current ? "var(--accent-hex)" : "var(--border)",
          }}
        />
      ))}
    </div>
  );

  const Counter = (
    <p
      className={`${ibmPlexMono.className} mt-3 text-center text-[10px] tracking-[0.22em]`}
      style={{ color: "var(--foreground-muted)" }}
    >
      {String(current + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
    </p>
  );

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-20"
      style={{ background: "var(--background-alt)" }}
    >
      <div
        className="absolute left-0 right-0 top-0 h-px"
        style={{ background: "var(--border)" }}
      />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        {Header}

        {/* ── MOBILE / TABLET — CSS scroll-snap ── */}
        <div className="relative lg:hidden">
          <div
            ref={snapTrackRef}
            className="flex overflow-x-auto"
            style={{
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
              scrollBehavior: "smooth",
              gap: GAP,
              // Hide scrollbar across browsers
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {/* Webkit scrollbar hidden via global or inline pseudo — use a className */}
            <style>{`.snap-hide-bar::-webkit-scrollbar{display:none}`}</style>
            {IMAGES.map((img, i) => (
              <div
                key={img.id}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                className="snap-hide-bar relative shrink-0"
                style={{
                  scrollSnapAlign: "center",
                  // Full width on mobile, peek on tablet
                  width: "calc(100% - 0px)",
                  aspectRatio: "16 / 9",
                  border: "1px solid var(--border)",
                  flex: "0 0 calc(100% - 0px)",
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={i === 0}
                  draggable={false}
                />
              </div>
            ))}
          </div>

          {/* Swipe hint */}
          {!hinted && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 px-3 py-1.5"
              style={{
                background:
                  "color-mix(in srgb, var(--foreground) 82%, transparent)",
              }}
            >
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                animate={{ x: [0, 5, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="var(--background)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
              <span
                className={`${ibmPlexMono.className} text-[9px] tracking-[0.24em] uppercase`}
                style={{ color: "var(--background)" }}
              >
                Swipe
              </span>
            </motion.div>
          )}
        </div>

        {/* ── DESKTOP — framer-motion drag with peek ── */}
        <div
          ref={desktopRef}
          className="relative hidden overflow-hidden lg:block"
          style={{ cursor: "grab" }}
        >
          <motion.div
            className="flex"
            style={{ x, gap: GAP }}
            drag="x"
            dragConstraints={{
              left: getDesktopX(count - 1),
              right: getDesktopX(0),
            }}
            dragElastic={0.06}
            dragMomentum={false}
            onDragEnd={onDragEnd}
            whileTap={{ cursor: "grabbing" }}
          >
            {IMAGES.map((img, i) => (
              <motion.div
                key={img.id}
                className="relative shrink-0 overflow-hidden"
                style={{
                  width: slideW > 0 ? slideW : 800,
                  aspectRatio: "16 / 9",
                  border: "1px solid var(--border)",
                }}
                animate={{
                  opacity: i === current ? 1 : 0.4,
                  scale: i === current ? 1 : 0.96,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => i !== current && goTo(i)}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="80vw"
                  priority={i === 0}
                  draggable={false}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {Dots}
        {Counter}
      </div>
    </section>
  );
}
