"use client";
import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { SponsorLogo } from "@/types";

export function InfiniteMarquee({
  items,
  className,
}: {
  items: SponsorLogo[];
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 0.5;

    const tick = () => {
      posRef.current -= speed;
      const halfWidth = track.scrollWidth / 2;
      if (Math.abs(posRef.current) >= halfWidth) {
        posRef.current = 0;
      }
      track.style.transform = `translateX(${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current!);
  }, []);

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-border bg-card/30",
        className,
      )}
      aria-label="Sponsor logos marquee"
    >
      <div ref={trackRef} className="flex w-max items-stretch gap-3 py-3">
        <MarqueeGroup items={items} ariaHidden={false} />
        <MarqueeGroup items={items} ariaHidden />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}

function MarqueeGroup({
  items,
  ariaHidden,
}: {
  items: SponsorLogo[];
  ariaHidden: boolean;
}) {
  return (
    <div className="flex shrink-0 items-stretch gap-3" aria-hidden={ariaHidden}>
      {items.map((logo) => (
        <div
          key={logo.id}
          className="flex h-10 items-center justify-center whitespace-nowrap rounded-none border border-border bg-background/40 px-4 text-xs tracking-[0.28em] text-muted-foreground"
        >
          {logo.name}
        </div>
      ))}
    </div>
  );
}
