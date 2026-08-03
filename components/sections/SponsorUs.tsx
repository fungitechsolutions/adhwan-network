"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SponsorForm } from "@/components/ui/SponsorForm";
import { companyInfo } from "@/utils/company-info";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SponsorUs() {
  return (
    <section
      id="sponsor"
      className="scroll-mt-20 bg-[var(--canvas)] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <SectionHeader
            eyebrow="Sponsor us"
            title="Partner with us"
            description="Put your brand inside nights that western Nepal actually shows up for."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 grid overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--canvas-elevated)] lg:grid-cols-2">
            <div className="flex flex-col justify-between border-b border-[var(--hairline)] p-6 sm:p-8 lg:border-r lg:border-b-0">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
                  Get in touch
                </p>
                <div className="mt-5 space-y-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wide text-[var(--mute)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${companyInfo.contactEmail}`}
                      className="mt-1 block text-sm font-medium text-[var(--link)] underline underline-offset-4"
                    >
                      {companyInfo.contactEmail}
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wide text-[var(--mute)]">
                      Phone
                    </p>
                    <a
                      href={`tel:${companyInfo.contactNumber.replace(/\s/g, "")}`}
                      className="mt-1 block text-sm font-medium text-[var(--ink)]"
                    >
                      {companyInfo.contactNumber}
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wide text-[var(--mute)]">
                      Find us
                    </p>
                    <p className="mt-1 text-sm text-[var(--body)]">
                      {companyInfo.addressLine1}
                      <br />
                      {companyInfo.addressLine2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-1.5 sm:gap-3">
                {[
                  { value: companyInfo.combinedAttendees, label: "Attendees" },
                  {
                    value: companyInfo.majorFestivalsCount,
                    label: "Festivals",
                  },
                  {
                    value: "10+",
                    label: "Yrs exp.",
                  },
                ].map(({ value, label }) => (
                  <div
                    key={label}
                    className="rounded-lg border border-[var(--hairline)] bg-[var(--canvas)] px-1.5 py-2.5 text-center sm:rounded-xl sm:p-4"
                  >
                    <p className="whitespace-nowrap text-sm font-semibold tracking-[-0.3px] text-[var(--ink)] sm:text-lg sm:tracking-[-0.4px]">
                      {value}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wide text-[var(--mute)] sm:mt-1 sm:text-[10px]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[var(--canvas)] p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
                Sponsorship inquiry
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.4px] text-[var(--ink)]">
                Tell us your goals
              </h3>
              <p className="mt-2 mb-6 text-sm leading-5 text-[var(--body)]">
                We&apos;ll propose a package that fits your brand and budget.
              </p>
              <SponsorForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
