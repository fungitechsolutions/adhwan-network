// LIGHT-THEME SUBSTITUTIONS:
// - Eyebrow labels: text-muted-foreground → text-[var(--accent-hex)] + font-mono uppercase
// - bg-card/30 → bg-[color-mix(in_srgb,var(--card)_70%,transparent)]
// - Line-grid texture moved to inner wrapper div (SectionWrapper doesn't accept style prop)
// - "Why sponsor?" panel replaced with full contact info block from companyInfo
// - Layout: contact left | 1px border divider | form right (no gap between them)
// - Responsive: stacks vertically on mobile, side-by-side on lg+

import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SponsorForm } from "@/components/ui/SponsorForm";
import { LogoCloud } from "../logo-cloud";
import { companyInfo } from "@/utils/company-info";

export function SponsorUs() {
  return (
    <SectionWrapper id="sponsor" className="py-16 sm:py-20">
      {/* Section header */}
      <Reveal>
        <div className="mb-8 border-b border-border pb-5">
          <p className="font-mono text-xs tracking-[0.34em] uppercase text-[var(--accent-hex)]">
            SPONSOR US
          </p>
          <h2 className="mt-3 font-heading text-5xl tracking-[0.06em] text-[var(--foreground)] sm:text-6xl">
            Partner with Us
          </h2>
        </div>
      </Reveal>

      {/* Logo cloud — untouched */}
      <Reveal delay={0.05}>
        {/* <InfiniteMarquee items={sponsorLogos} className="mb-10" /> */}
        <LogoCloud />
      </Reveal>

      {/* Two-column panel: contact left, form right — no gap, divided by border */}
      <Reveal delay={0.06}>
        <div
          className="mt-12 border border-border"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h32v32H0z' fill='none'/%3E%3Cline x1='0' y1='0' x2='0' y2='32' stroke='%23D9D5CF' stroke-opacity='0.35' stroke-width='1'/%3E%3Cline x1='0' y1='0' x2='32' y2='0' stroke='%23D9D5CF' stroke-opacity='0.35' stroke-width='1'/%3E%3C/svg%3E")`,
          }}
        >
          <div className="grid lg:grid-cols-2">
            {/* LEFT — Contact info */}
            <div className="flex flex-col justify-between p-6 sm:p-8 border-b border-border lg:border-b-0 lg:border-r">
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--accent-hex)] mb-6">
                  GET IN TOUCH
                </p>

                {/* Contact rows */}
                <div className="space-y-0 divide-y divide-border">
                  <div className="group flex items-start gap-4 py-4 pl-3 border-l-2 border-transparent transition-all hover:border-[var(--accent-hex)] hover:bg-[var(--background-alt)]">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] pt-0.5 w-14 shrink-0">
                      EMAIL
                    </span>
                    <a
                      href={`mailto:${companyInfo.contactEmail}`}
                      className="font-serif text-sm sm:text-base text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--accent-hex)] transition-colors break-all"
                    >
                      {companyInfo.contactEmail}
                    </a>
                  </div>

                  <div className="group flex items-start gap-4 py-4 pl-3 border-l-2 border-transparent transition-all hover:border-[var(--accent-hex)] hover:bg-[var(--background-alt)]">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] pt-0.5 w-14 shrink-0">
                      PHONE
                    </span>
                    <a
                      href={`tel:${companyInfo.contactNumber.replace(/\s/g, "")}`}
                      className="font-serif text-sm sm:text-base text-[var(--foreground)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--accent-hex)] transition-colors"
                    >
                      {companyInfo.contactNumber}
                    </a>
                  </div>

                  <div className="group flex items-start gap-4 py-4 pl-3 border-l-2 border-transparent transition-all hover:border-[var(--accent-hex)] hover:bg-[var(--background-alt)]">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] pt-0.5 w-14 shrink-0">
                      FIND US
                    </span>
                    <address className="not-italic font-serif text-sm sm:text-base text-[var(--foreground)] leading-7">
                      {companyInfo.addressLine1}
                      <br />
                      {companyInfo.addressLine2}
                    </address>
                  </div>

                  <div className="group flex items-start gap-4 py-4 pl-3 border-l-2 border-transparent transition-all hover:border-[var(--accent-hex)] hover:bg-[var(--background-alt)]">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] pt-0.5 w-14 shrink-0">
                      EST.
                    </span>
                    <span className="font-serif text-sm sm:text-base text-[var(--foreground)]">
                      {companyInfo.foundedYear} — Butwal, Nepal
                    </span>
                  </div>
                </div>

                {/* Stats strip */}
                <div className="mt-6 grid grid-cols-3 divide-x divide-border border border-border">
                  <div className="px-4 py-3 text-center">
                    <p className="font-heading text-2xl tracking-wide text-[var(--secondary-hex)]">
                      {companyInfo.combinedAttendees}
                    </p>
                    <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] mt-0.5">
                      Attendees
                    </p>
                  </div>
                  <div className="px-4 py-3 text-center">
                    <p className="font-heading text-2xl tracking-wide text-[var(--secondary-hex)]">
                      {companyInfo.majorFestivalsCount}
                    </p>
                    <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] mt-0.5">
                      Festivals
                    </p>
                  </div>
                  <div className="px-4 py-3 text-center">
                    <p className="font-heading text-2xl tracking-wide text-[var(--secondary-hex)]">
                      {companyInfo.founderExperience}
                    </p>
                    <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-[var(--foreground-muted)] mt-0.5">
                      Experience
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer tag */}
              <div className="mt-8 font-mono text-[9px] tracking-[0.24em] uppercase text-[var(--foreground-muted)] border-l-2 border-[var(--accent-green)] pl-3">
                PACKAGES AVAILABLE&nbsp;•&nbsp;CUSTOM
                ACTIVATIONS&nbsp;•&nbsp;REAL IMPACT
              </div>
            </div>

            {/* RIGHT — Sponsorship form */}
            <div className="p-6 sm:p-8 bg-[color-mix(in_srgb,var(--card)_50%,transparent)]">
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[var(--accent-hex)] mb-1">
                SPONSORSHIP INQUIRY
              </p>
              <h3 className="font-serif text-xl text-[var(--foreground)]">
                Tell us your goals
              </h3>
              <p className="mt-2 mb-6 text-sm leading-7 text-[var(--foreground-muted)]">
                We'll propose a package that fits your brand and budget.
              </p>
              <SponsorForm />
            </div>
          </div>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
