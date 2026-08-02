"use client";

import { Reveal } from "@/components/ui/Reveal";
import { mapLocations } from "@/utils/map-locations";
import { MapClientOnly } from "@/components/ui/MapClientOnly";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function LocationMap() {
  return (
    <section
      id="location"
      className="scroll-mt-20 bg-[var(--canvas)] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeader
            eyebrow="Find us"
            title="Butwal, Nepal"
            action={
              <span className="font-mono text-xs text-[var(--mute)]">
                {mapLocations.length} locations
              </span>
            }
            className="mb-8"
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--canvas-elevated)]">
            <MapClientOnly />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
