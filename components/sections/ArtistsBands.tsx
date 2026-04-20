import { bands } from "@/constants/mock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { BandCard } from "@/components/ui/BandCard";
export function ArtistsBands() {
  return (
    <SectionWrapper
      id="artists"
      className="py-16 sm:py-20"
      style={{ background: "var(--background-cream-alt)" }}
    >
      <Reveal>
        <div
          className="mb-12 border-b pb-6"
          style={{ borderColor: "var(--border-cream)" }}
        >
          <p
            className="text-[10px] tracking-[0.34em] uppercase font-mono mb-3"
            style={{ color: "var(--accent-hex)" }}
          >
            Artists &amp; Bands
          </p>
          <h2
            className="font-serif text-[clamp(2.4rem,5vw,3.8rem)] leading-none tracking-[-0.01em]"
            style={{ color: "var(--foreground-dark)" }}
          >
            Lineup highlights
          </h2>
          <p
            className="mt-3 max-w-xl text-sm leading-7"
            style={{ color: "var(--foreground-dark-muted)" }}
          >
            Curated artists, sharp identities, and live sets designed for
            impact. Full lineup reveal coming soon.
          </p>
        </div>
      </Reveal>

      {/* Row list */}
      <div className="border-t" style={{ borderColor: "var(--border-cream)" }}>
        {bands.map((band, idx) => (
          <Reveal key={band.id} delay={idx * 0.05}>
            <BandCard band={band} index={idx + 1} />
          </Reveal>
        ))}
      </div>

      {/* Footer note */}
      <Reveal delay={bands.length * 0.05}>
        <p
          className="mt-8 text-[10px] tracking-[0.22em] uppercase font-mono text-center"
          style={{ color: "var(--foreground-dark-muted)" }}
        >
          More artists to be announced
        </p>
      </Reveal>
    </SectionWrapper>
  );
}
