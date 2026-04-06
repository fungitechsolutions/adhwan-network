import Image from "next/image"
import { Reveal } from "@/components/ui/Reveal"
import { SectionWrapper } from "@/components/ui/SectionWrapper"

export function AboutUs() {
  return (
    <SectionWrapper id="about" className="py-16 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-4">
            <p className="text-xs tracking-[0.34em] text-muted-foreground">ABOUT US</p>
            <h2 className="font-heading text-5xl leading-none tracking-[0.06em] sm:text-6xl">
              Built for nights that cut.
            </h2>
            <p className="font-serif text-lg leading-8 text-foreground/90">
              Adhwan Network curates sharp-edged experiences: festivals, showcases, and community-led live events.
            </p>
            <p className="max-w-prose text-sm leading-7 text-muted-foreground">
              We obsess over staging, sound, and momentum — the stuff you feel in your chest before you can name it.
              This is a mock story block for now; swap in your real company history when ready.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative overflow-hidden border border-border bg-card/40">
            <div className="relative aspect-4/3 w-full">
              <Image
                src="/placeholders/about.svg"
                alt="About Adhwan Network"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  )
}

