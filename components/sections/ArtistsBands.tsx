import { bands } from "@/constants/mock"
import { Reveal } from "@/components/ui/Reveal"
import { SectionWrapper } from "@/components/ui/SectionWrapper"
import { BandCard } from "@/components/ui/BandCard"

export function ArtistsBands() {
  return (
    <SectionWrapper id="artists" className="py-16 sm:py-20">
      <Reveal>
        <div className="mb-8 border-b border-border pb-5">
          <p className="text-xs tracking-[0.34em] text-muted-foreground">ARTISTS & BANDS</p>
          <h2 className="mt-3 font-heading text-5xl tracking-[0.06em] sm:text-6xl">
            Lineup highlights
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
            Curated artists, sharp identities, and live sets designed for impact.
            <br />
            Full lineup reveal coming soon.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {bands.map((band, idx) => (
          <Reveal key={band.id} delay={idx * 0.05}>
            <BandCard band={band} />
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  )
}

