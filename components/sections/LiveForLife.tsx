// LIGHT-THEME SUBSTITUTIONS:
// - Eyebrow: text-muted-foreground → text-[var(--accent-hex)] + font-mono uppercase
// - Heading: explicit text-[var(--foreground)]
// - Section uses --background-alt to create section rhythm (alternating bg)
// - Ghost watermark mirrors RewindFest but positioned left
// - flip=true → text right-aligned, creates visual mirror of RewindFest

import { events } from "@/constants/mock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EventCard } from "@/components/ui/EventCard";

export function LiveForLife() {
  return (
    <SectionWrapper
      id="live-for-life"
      className="relative overflow-hidden bg-[var(--background-alt)] py-16 sm:py-20"
    >
      {/* Ghost watermark — mirrored to left side */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 -top-4 select-none font-heading text-[11rem] leading-none tracking-tight text-[var(--foreground)] opacity-[0.04] sm:text-[16rem]"
      >
        02
      </span>

      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-6 border-b border-border pb-5">
          <div>
            <p className="font-mono text-xs tracking-[0.34em] uppercase text-[var(--accent-hex)]">
              COMMUNITY BENEFIT
            </p>
            <h2 className="mt-3 font-heading text-5xl tracking-[0.06em] text-[var(--foreground)] sm:text-6xl">
              Live for Life
            </h2>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        {/* flip=true → date pill and text right-aligned, image scrim same */}
        <EventCard event={events.liveForLife} />
      </Reveal>
    </SectionWrapper>
  );
}
