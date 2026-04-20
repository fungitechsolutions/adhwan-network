"use client";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { bebas, ibmPlexMono } from "@/font";
import { mapLocations } from "@/utils/map-locations";
import { MapClientOnly } from "@/components/ui/MapClientOnly";

export default function LocationMap() {
  return (
    <SectionWrapper
      id="location"
      className="py-16 sm:py-20"
      style={{ background: "var(--background-cream-alt)" }}
    >
      <Reveal>
        <div
          className="mb-10 flex items-end justify-between gap-6 border-b pb-5"
          style={{ borderColor: "var(--border-cream)" }}
        >
          <div>
            <p
              className={`${ibmPlexMono.className} text-xs tracking-[0.34em] uppercase`}
              style={{ color: "var(--accent-hex)" }}
            >
              Find Us
            </p>
            <h2
              className={`${bebas.className} mt-3 text-5xl tracking-[0.06em] sm:text-6xl`}
              style={{ color: "var(--foreground-dark)" }}
            >
              Butwal, Nepal
            </h2>
          </div>
          <span
            className={`${ibmPlexMono.className} self-end pb-1 text-[10px] tracking-[0.2em]`}
            style={{ color: "var(--foreground-dark-muted)" }}
          >
            {mapLocations.length} LOCATIONS
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <MapClientOnly />
      </Reveal>
    </SectionWrapper>
  );
}
