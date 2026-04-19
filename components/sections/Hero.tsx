"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { instrumentSerif } from "@/font";

/**
 * All colours come from CSS variables declared in globals.css (or written
 * at runtime by injectTheme() from @/constants/site-theme).
 * To change the palette, edit site-theme.ts — no changes needed here.
 */

type Stat = { value: string; label: string };

const STRIP = ["Rewind Fest", "Live for Life", "Chakra", "Amadhyam"] as const;
const stripItems = [...STRIP, ...STRIP];

const STATS: Stat[] = [
  { value: "2", label: "Flagship events" },
  { value: "20+", label: "Partners & crews" },
  { value: "2026", label: "Calendar in motion" },
  { value: "Live", label: "Production-first" },
];

export function Hero(): React.JSX.Element {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setTimeout(() => {
      setIsMobile(mq.matches);
    }, 0);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const track = trackRef.current;
    if (!track) return;

    const speed = 0.4;
    const tick = () => {
      posRef.current -= speed;
      const halfWidth = track.scrollWidth / 2;
      if (Math.abs(posRef.current) >= halfWidth) posRef.current = 0;
      track.style.transform = `translateX(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current!);
  }, [isMobile]);

  return (
    <section className="relative flex flex-col overflow-hidden bg-[var(--background)]">
      {/* ── Ambient / grain layer (light edition) ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Warm base wash */}
        <div className="absolute inset-0 bg-[var(--background)]/60" />

        {/* Subtle dot grid — lighter opacity for light theme */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--foreground-muted) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Grain texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "160px",
          }}
        />

        {/* Cyan glow blob — top centre, soft */}
        <div
          className="absolute left-1/2 -top-24 h-80 w-[520px] -translate-x-1/2 rounded-full blur-[130px]"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--accent-hex) 18%, transparent)",
          }}
        />

        {/* Blue glow blob — left shoulder */}
        <div
          className="absolute left-[8%] top-[8%] h-64 w-96 rounded-full blur-[110px]"
          style={{
            backgroundColor:
              "color-mix(in srgb, var(--secondary-hex) 10%, transparent)",
          }}
        />

        {/* Light vignette to keep edges calm */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,transparent_40%,var(--background)_100%)]" />
      </div>

      {/* ── Body ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start px-4 pb-20 pt-24 text-left sm:px-6 lg:items-center lg:px-8 lg:pb-28 lg:pt-32 lg:text-center">
        {/* Eyebrow pill */}
        <div className="mb-10 inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--card-tint)] px-4 py-1.5 backdrop-blur-sm lg:mb-14">
          {/* Green pulse dot = "live" signal */}
          <span
            className="size-1.5 animate-pulse rounded-full"
            style={{ backgroundColor: "var(--accent-green)" }}
            aria-hidden="true"
          />
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
            Live music network — Butwal
          </span>
        </div>

        {/* Headline */}
        <div className="w-full max-w-5xl">
          <h1 className={cn(instrumentSerif.className, "font-serif")}>
            <span className="block text-left text-[clamp(43px,7.8vw,64px)] font-semibold leading-[1.04] tracking-[-0.02em] text-[var(--foreground)] md:whitespace-nowrap lg:text-center">
              The creative standard in
            </span>
            <span className="block text-left text-[clamp(43px,7.8vw,64px)] font-semibold leading-[1.04] tracking-[-0.02em] md:whitespace-nowrap lg:text-center">
              {/* Accent word uses the cyan brand colour */}
              <span className="italic" style={{ color: "var(--accent-hex)" }}>
                live
              </span>
              <span className="text-[var(--foreground)]"> production.</span>
            </span>
          </h1>
        </div>

        {/* CTAs */}
        <div className="mt-10 flex w-full flex-wrap items-center justify-start gap-4 lg:w-auto lg:justify-center">
          {/* Primary button — cyan fill */}
          <Button
            className="h-auto rounded-none px-8 py-3.5 text-[13px] font-bold uppercase tracking-[0.07em] sm:w-auto"
            style={{
              backgroundColor: "var(--accent-hex)",
              color: "#ffffff",
              // hover handled via Tailwind in globals or inline via onMouse* if needed
            }}
            onClick={() =>
              document
                .getElementById("rewind-fest")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Explore events
            <ArrowRightIcon
              size={14}
              weight="bold"
              className="ml-2"
              aria-hidden="true"
            />
          </Button>

          {/* Secondary button — green fill */}
          <Button
            className="h-auto rounded-none px-8 py-3.5 text-[13px] font-bold uppercase tracking-[0.07em] sm:w-auto transition-colors duration-200 hover:brightness-110"
            style={{
              backgroundColor: "var(--accent-green)",
              color: "#ffffff",
            }}
            onClick={() =>
              document
                .getElementById("sponsor")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Sponsor a show
          </Button>
        </div>

        {/* Event name strip */}
        <div className="relative mt-12 w-full lg:w-auto">
          {/* Mobile: auto-scrolling marquee */}
          <div className="overflow-hidden lg:hidden">
            <div ref={trackRef} className="flex w-max items-center gap-0">
              {stripItems.map((s, i) => (
                <span
                  key={`${s}-${i}`}
                  className="shrink-0 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--foreground-muted)]"
                >
                  {s}
                  <span
                    className="mx-3 text-[var(--border)]"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Desktop: static row */}
          <div className="hidden lg:flex w-full items-center justify-center whitespace-nowrap">
            {STRIP.map((s, i) => (
              <span
                key={s}
                className="shrink-0 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--foreground-muted)]"
              >
                {s}
                {i < STRIP.length - 1 ? (
                  <span
                    className="ml-3 text-[var(--border)]"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </div>

          {/* Fade edges — mobile only */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[var(--background)] to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--background)] to-transparent lg:hidden" />
        </div>
      </div>

      {/* ── Divider ── */}
      <div
        aria-hidden="true"
        className="relative z-10 h-px bg-[var(--border)]"
      />

      {/* ── Stats strip ── */}
      <div className="relative z-10 bg-[var(--card-tint)] backdrop-blur-sm border-b border-[var(--border)]">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 px-6 py-8",
                // Right border on all except last
                i < STATS.length - 1 && "border-r border-[var(--border)]",
              )}
            >
              <dt className="order-2 text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                {stat.label}
              </dt>
              <dd
                className="order-1 font-serif text-[clamp(24px,2.5vw,36px)] font-semibold leading-none tracking-tight"
                // Stat values in accent-blue for a subtle brand touch
                style={{ color: "var(--secondary-hex)" }}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
