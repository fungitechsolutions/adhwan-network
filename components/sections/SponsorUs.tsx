import { sponsorLogos } from "@/constants/mock";
import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { SponsorForm } from "@/components/ui/SponsorForm";
import { LogoCloud } from "../logo-cloud";

export function SponsorUs() {
  return (
    <SectionWrapper id="sponsor" className="py-16 sm:py-20">
      <Reveal>
        <div className="mb-8 border-b border-border pb-5">
          <p className="text-xs tracking-[0.34em] text-muted-foreground">
            SPONSOR US
          </p>
          <h2 className="mt-3 font-heading text-5xl tracking-[0.06em] sm:text-6xl">
            Partner with the US
          </h2>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        {/* <InfiniteMarquee items={sponsorLogos} className="mb-10" /> */}
        <LogoCloud />
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal delay={0.06}>
          <div className="space-y-3 border border-border bg-card/30 p-5">
            <h3 className="font-serif text-xl">Why sponsor?</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>High-intent audiences, bold identity, sharp placements.</li>
              <li>On-site visibility + digital rollouts across events.</li>
              <li>Custom activations: merch, booths, stage callouts.</li>
            </ul>
            <div className="mt-4 border-t border-border pt-4 text-xs tracking-[0.24em] text-muted-foreground">
              PACKAGES AVAILABLE • BRUTALIST PLACEMENTS • REAL IMPACT
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border border-border bg-card/30 p-5">
            <h3 className="font-serif text-xl">Sponsorship inquiry</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Tell us your goals and we’ll propose a fit.
            </p>
            <div className="mt-5">
              <SponsorForm />
            </div>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
