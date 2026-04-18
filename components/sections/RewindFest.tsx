// LIGHT-THEME SUBSTITUTIONS:
// - Eyebrow: text-muted-foreground → text-[var(--accent-hex)] + font-mono uppercase
// - Heading: explicit text-[var(--foreground)]
// - Section uses --background (default), no override needed
// - Ghost watermark added for editorial depth (Bebas Neue, opacity-[0.07])

import { events } from "@/constants/mock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EventCard } from "@/components/ui/EventCard";

export function RewindFest() {
  return (
    <SectionWrapper
      id="rewind-fest"
      className="relative overflow-hidden py-16 sm:py-20"
    >
      {/* Ghost watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-4 select-none font-heading text-[11rem] leading-none tracking-tight text-[var(--foreground)] opacity-[0.04] sm:text-[16rem]"
      >
        01
      </span>

      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-6 border-b border-border pb-5">
          <div>
            <p className="font-mono text-xs tracking-[0.34em] uppercase text-[var(--accent-hex)]">
              FEATURED EVENT
            </p>
            <h2 className="mt-3 font-heading text-5xl tracking-[0.06em] text-[var(--foreground)] sm:text-6xl">
              Rewind Fest
            </h2>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        {/* flip=false → date pill and text left-aligned */}
        <EventCard event={events.rewindFest} />
      </Reveal>
    </SectionWrapper>
  );
}
