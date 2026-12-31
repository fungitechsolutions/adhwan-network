"use client";

import { useEffect, useRef, useState } from "react";
import { venues } from "@/constants/events";
import { VenueMap } from "@/components/ui/VenueMap";
import { cn } from "@/lib/utils";

const spots = venues.map(({ name, lat, lon, radius }) => ({
  name,
  lat,
  lon,
  radius,
}));

export function Venues() {
  const [active, setActive] = useState<number | null>(null);
  const map = useRef<HTMLDivElement>(null);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(wait.current), []);

  function select(index: number | null) {
    clearTimeout(wait.current);
    setActive(index);
  }

  return (
    <section id="venues" className="relative scroll-mt-28 pb-28 sm:pb-40">
      <div aria-hidden className="glow -top-10 -left-[460px]" />
      <div className="shell relative z-10 grid gap-x-14 lg:grid-cols-[1fr_1.1fr] xl:gap-x-20">
        <h2 className="display text-[clamp(2.75rem,6vw,5.25rem)]">
          From club floor to open ground
        </h2>
        <div
          ref={map}
          className="mt-10 scroll-mt-24 h-[min(120vw,70svh)] min-h-[380px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-auto lg:min-h-[760px]"
        >
          <VenueMap
            spots={spots}
            active={active}
            onSelect={select}
            className="size-full"
          />
        </div>
        <ul className="mt-6 lg:mt-10 lg:self-end">
          {venues.map((v, i) => (
            <li
              key={v.name}
              // Resting the mouse on a venue flies there; passing over doesn't.
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                clearTimeout(wait.current);
                wait.current = setTimeout(() => setActive(i), 180);
              }}
              onPointerLeave={() => clearTimeout(wait.current)}
              className="border-t border-white/25 py-6 first:border-t-0 lg:py-7"
            >
              <h3>
                <button
                  type="button"
                  aria-pressed={active === i}
                  onClick={() => {
                    select(i);
                    // On small screens the map sits above the list.
                    if (window.matchMedia("(max-width: 1023px)").matches)
                      map.current?.scrollIntoView({ block: "start" });
                  }}
                  className={cn(
                    "display focus-ring cursor-pointer text-left text-[clamp(2.25rem,4.2vw,3.75rem)] transition-colors duration-300",
                    active === i && "text-[var(--brand-green)]",
                  )}
                >
                  {v.name}
                </button>
              </h3>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 text-base leading-7">
                <div>
                  <p>{v.area}</p>
                  <p className="max-w-[36ch] text-[var(--body)]">
                    {v.shows.join(", ")}
                  </p>
                </div>
                <a
                  href={v.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Directions to ${v.name} on Google Maps`}
                  className="btn-pill border-white/50"
                >
                  Directions
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
