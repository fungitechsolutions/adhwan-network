import { events } from "@/constants/mock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EventCard } from "@/components/ui/EventCard";

export function LiveForLife() {
  return (
    <SectionWrapper id="live-for-life" className="py-16 sm:py-20">
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-6 border-b border-border pb-5">
          <div>
            <p className="text-xs tracking-[0.34em] text-muted-foreground">
              COMMUNITY BENEFIT
            </p>
            <h2 className="mt-3 font-heading text-5xl tracking-[0.06em] sm:text-6xl">
              Live for Life
            </h2>
          </div>
          {/* <p className="hidden max-w-sm text-right text-sm leading-7 text-muted-foreground md:block">
            Same structure, flipped rhythm — visually distinct.
          </p> */}
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <EventCard event={events.liveForLife} flip />
      </Reveal>
    </SectionWrapper>
  );
}
