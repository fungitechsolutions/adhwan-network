import { bands } from "@/constants/mock";
import { Reveal } from "@/components/ui/Reveal";
import { BandCard } from "@/components/ui/BandCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ArtistsBands() {
  return (
    <section
      id="artists"
      className="scroll-mt-20 bg-[var(--canvas)] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeader
            eyebrow="Artists & bands"
            title="Lineup highlights"
            description="Curated artists, sharp identities, and live sets designed for impact. Full lineup reveal coming soon."
            className="mb-10"
          />
        </Reveal>

        <div className="grid gap-3">
          {bands.map((band, idx) => (
            <Reveal key={band.id} delay={idx * 0.04}>
              <div className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--canvas-elevated)]">
                <BandCard band={band} index={idx + 1} />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={bands.length * 0.04}>
          <p className="mt-8 text-center font-mono text-xs uppercase tracking-wide text-[var(--mute)]">
            More artists to be announced
          </p>
        </Reveal>
      </div>
    </section>
  );
}
