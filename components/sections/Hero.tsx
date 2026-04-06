"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { instrumentSerif } from "@/font";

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
    <section className="relative flex flex-col overflow-hidden bg-background">
      {/* Ambient / grain (no image) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(circle_at_1px_1px,rgba(240,237,232,0.9)_1px,transparent_0)] bg-size-[18px_18px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "160px",
          }}
        />
        <div className="absolute left-1/2 top-[-140px] h-[420px] w-[740px] -translate-x-1/2 rounded-full bg-(--secondary-hex)/10 blur-[120px]" />
        <div className="absolute left-[10%] top-[12%] h-[320px] w-[520px] rounded-full bg-(--accent-hex)/08 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_30%,rgba(14,14,14,0.65)_75%,rgba(14,14,14,0.9)_100%)]" />
      </div>

      {/* Body */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start px-4 pb-20 pt-24 text-left sm:px-6 lg:items-center lg:px-8 lg:pb-28 lg:pt-32 lg:text-center">
        {/* Eyebrow */}
        <div className="mb-10 inline-flex items-center gap-2.5 border border-border bg-card/70 px-4 py-1.5 backdrop-blur-sm lg:mb-14">
          <span
            className="size-1.5 animate-pulse rounded-full bg-(--accent-hex)"
            aria-hidden="true"
          />
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Live music network — Butwal
          </span>
        </div>

        {/* Headline */}
        <div className="w-full max-w-5xl">
          <h1 className={cn(instrumentSerif.className, "font-serif")}>
            <span className="block text-left text-[clamp(36px,7.8vw,64px)] font-semibold leading-[1.04] tracking-[-0.02em] text-foreground md:whitespace-nowrap lg:text-center">
              The creative standard in
            </span>
            <span className="block text-left text-[clamp(36px,7.8vw,64px)] font-semibold leading-[1.04] tracking-[-0.02em] md:whitespace-nowrap lg:text-center">
              <span className="italic text-(--accent-hex)">live</span>
              <span className="text-foreground"> production.</span>
            </span>
          </h1>
        </div>

        {/* Subtext */}
        {/* <p className="mt-8 max-w-xl text-[15px] leading-[1.8] text-muted-foreground lg:text-[17px]">
          Production-first live music network from Butwal.
        </p> */}

        {/* CTAs */}
        <div className="mt-10 flex w-full flex-wrap items-center justify-start gap-4 lg:w-auto lg:justify-center">
          <Button
            className="h-auto w-full rounded-none px-8 py-3.5 text-[13px] font-bold uppercase tracking-[0.07em] sm:w-auto"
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

          <Button
            variant="outline"
            className="h-auto w-full rounded-none px-8 py-3.5 text-[13px] font-medium tracking-wide sm:w-auto"
            onClick={() =>
              document
                .getElementById("sponsor")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Sponsor a show
          </Button>
        </div>

        {/* Strip */}
        <div className="relative mt-12 w-full lg:w-auto">
          {/* mobile: auto-scrolling marquee */}
          <div className="overflow-hidden lg:hidden">
            <div ref={trackRef} className="flex w-max items-center gap-0">
              {stripItems.map((s, i) => (
                <span
                  key={`${s}-${i}`}
                  className="shrink-0 text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground"
                >
                  {s}
                  <span className="mx-3 text-border" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* desktop*/}
          <div className="hidden lg:flex w-full items-center justify-center whitespace-nowrap">
            {STRIP.map((s, i) => (
              <span
                key={s}
                className={cn(
                  "shrink-0 text-[11px] font-mono uppercase tracking-[0.16em] transition-colors duration-300",
                  "text-muted-foreground",
                )}
              >
                {s}
                {i < STRIP.length - 1 ? (
                  <span className="ml-3 text-border" aria-hidden="true">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </div>

          {/* fade edges — mobile only */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent lg:hidden" />
        </div>
      </div>

      {/* Divider */}
      <div aria-hidden="true" className="relative z-10 h-px bg-border" />

      {/* Stats strip */}
      <div className="relative z-10 bg-card/70 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center gap-1.5 border-r border-border px-6 py-8 last:border-r-0"
            >
              <dt className="order-2 text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="order-1 font-serif text-[clamp(24px,2.5vw,36px)] font-semibold leading-none tracking-tight text-foreground">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
