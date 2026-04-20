import { events } from "@/constants/mock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { EventCard } from "@/components/ui/EventCard";

export default function Events() {
  return (
    <SectionWrapper
      id="events"
      className="py-16 sm:py-20"
      style={{ background: "var(--background-cream)" }}
    >
      <Reveal>
        <div
          className="mb-10 flex items-end justify-between gap-6 border-b pb-5"
          style={{ borderColor: "var(--border-cream)" }}
        >
          <div>
            <p
              className="font-mono text-xs tracking-[0.34em] uppercase"
              style={{ color: "var(--accent-hex)" }}
            >
              Adhwan Network
            </p>
            <h2
              className="mt-3 font-heading text-5xl tracking-[0.06em] sm:text-6xl"
              style={{ color: "var(--foreground-dark)" }}
            >
              Events
            </h2>
          </div>
          <span
            className="self-end pb-1 font-mono text-[10px] tracking-[0.2em]"
            style={{ color: "var(--foreground-dark-muted)" }}
          >
            02 PRODUCTIONS
          </span>
        </div>
      </Reveal>

      <div className="flex flex-col">
        <Reveal delay={0.04}>
          <EventCard
            event={events.rewindFest}
            index="01"
            category="Featured Event"
            categoryColor="orange"
            flip={false}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <EventCard
            event={events.liveForLife}
            index="02"
            category="Community Benefit"
            categoryColor="green"
            flip={true}
          />
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
