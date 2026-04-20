"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SponsorForm } from "@/components/ui/SponsorForm";
import { LogoCloud } from "../logo-cloud";
import { companyInfo } from "@/utils/company-info";

export function SponsorUs() {
  return (
    <SectionWrapper
      id="sponsor"
      className="py-16 sm:py-20"
      style={{ background: "var(--background-cream)" }}
    >
      {/* Section header */}
      <Reveal>
        <div
          className="mb-8 border-b pb-5"
          style={{ borderColor: "var(--border-cream)" }}
        >
          <p
            className="font-mono text-xs tracking-[0.34em] uppercase"
            style={{ color: "var(--accent-hex)" }}
          >
            SPONSOR US
          </p>
          <h2
            className="mt-3 font-heading text-5xl tracking-[0.06em] sm:text-6xl"
            style={{ color: "var(--foreground-dark)" }}
          >
            Partner with Us
          </h2>
        </div>
      </Reveal>

      {/* Logo cloud */}
      <Reveal delay={0.05}>
        <LogoCloud />
      </Reveal>

      {/* Two-column panel */}
      <Reveal delay={0.06}>
        <div
          className="mt-12 border"
          style={{
            borderColor: "var(--border-cream)",
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h32v32H0z' fill='none'/%3E%3Cline x1='0' y1='0' x2='0' y2='32' stroke='%23C0B4A0' stroke-opacity='0.4' stroke-width='1'/%3E%3Cline x1='0' y1='0' x2='32' y2='0' stroke='%23C0B4A0' stroke-opacity='0.4' stroke-width='1'/%3E%3C/svg%3E")`,
          }}
        >
          <div className="grid lg:grid-cols-2">
            {/* LEFT — Contact info */}
            <div
              className="flex flex-col justify-between p-6 sm:p-8 border-b lg:border-b-0 lg:border-r"
              style={{ borderColor: "var(--border-cream)" }}
            >
              <div>
                <p
                  className="font-mono text-[10px] tracking-[0.3em] uppercase mb-6"
                  style={{ color: "var(--accent-hex)" }}
                >
                  GET IN TOUCH
                </p>

                {/* Contact rows */}
                <div
                  className="space-y-0 divide-y"
                  style={{ borderColor: "var(--border-cream)" }}
                >
                  {[
                    {
                      label: "EMAIL",
                      content: (
                        <a
                          href={`mailto:${companyInfo.contactEmail}`}
                          className="font-serif text-sm sm:text-base underline underline-offset-4 transition-colors break-all"
                          style={{
                            color: "var(--foreground-dark)",
                            textDecorationColor: "var(--border-cream)",
                          }}
                          onMouseEnter={(e) =>
                            ((
                              e.currentTarget as HTMLElement
                            ).style.textDecorationColor = "var(--accent-hex)")
                          }
                          onMouseLeave={(e) =>
                            ((
                              e.currentTarget as HTMLElement
                            ).style.textDecorationColor = "var(--border-cream)")
                          }
                        >
                          {companyInfo.contactEmail}
                        </a>
                      ),
                    },
                    {
                      label: "PHONE",
                      content: (
                        <a
                          href={`tel:${companyInfo.contactNumber.replace(/\s/g, "")}`}
                          className="font-serif text-sm sm:text-base underline underline-offset-4 transition-colors"
                          style={{
                            color: "var(--foreground-dark)",
                            textDecorationColor: "var(--border-cream)",
                          }}
                          onMouseEnter={(e) =>
                            ((
                              e.currentTarget as HTMLElement
                            ).style.textDecorationColor = "var(--accent-hex)")
                          }
                          onMouseLeave={(e) =>
                            ((
                              e.currentTarget as HTMLElement
                            ).style.textDecorationColor = "var(--border-cream)")
                          }
                        >
                          {companyInfo.contactNumber}
                        </a>
                      ),
                    },
                    {
                      label: "FIND US",
                      content: (
                        <address
                          className="not-italic font-serif text-sm sm:text-base leading-7"
                          style={{ color: "var(--foreground-dark)" }}
                        >
                          {companyInfo.addressLine1}
                          <br />
                          {companyInfo.addressLine2}
                        </address>
                      ),
                    },
                    {
                      label: "EST.",
                      content: (
                        <span
                          className="font-serif text-sm sm:text-base"
                          style={{ color: "var(--foreground-dark)" }}
                        >
                          {companyInfo.foundedYear} — Butwal, Nepal
                        </span>
                      ),
                    },
                  ].map(({ label, content }) => (
                    <div
                      key={label}
                      className="group flex items-start gap-4 py-4 pl-3 border-l-2 border-transparent transition-all"
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderLeftColor = "var(--accent-hex)";
                        el.style.background = "var(--background-cream-alt)";
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.borderLeftColor = "transparent";
                        el.style.background = "transparent";
                      }}
                    >
                      <span
                        className="font-mono text-[10px] tracking-[0.22em] uppercase pt-0.5 w-14 shrink-0"
                        style={{ color: "var(--foreground-dark-muted)" }}
                      >
                        {label}
                      </span>
                      {content}
                    </div>
                  ))}
                </div>

                {/* Stats strip */}
                <div
                  className="mt-6 grid grid-cols-3 divide-x border"
                  style={{
                    borderColor: "var(--border-cream)",
                    // divide-x color via CSS custom property workaround
                  }}
                >
                  {[
                    {
                      value: companyInfo.combinedAttendees,
                      label: "Attendees",
                    },
                    {
                      value: companyInfo.majorFestivalsCount,
                      label: "Festivals",
                    },
                    {
                      value: companyInfo.founderExperience,
                      label: "Experience",
                    },
                  ].map(({ value, label }) => (
                    <div
                      key={label}
                      className="px-4 py-3 text-center"
                      style={{ borderColor: "var(--border-cream)" }}
                    >
                      <p
                        className="font-heading text-2xl tracking-wide"
                        style={{ color: "var(--secondary-hex)" }}
                      >
                        {value}
                      </p>
                      <p
                        className="font-mono text-[9px] tracking-[0.22em] uppercase mt-0.5"
                        style={{ color: "var(--foreground-dark-muted)" }}
                      >
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer tag */}
              <div
                className="mt-8 font-mono text-[9px] tracking-[0.24em] uppercase pl-3"
                style={{
                  borderLeft: "2px solid var(--accent-green)",
                  color: "var(--foreground-dark-muted)",
                }}
              >
                PACKAGES AVAILABLE&nbsp;•&nbsp;CUSTOM
                ACTIVATIONS&nbsp;•&nbsp;REAL IMPACT
              </div>
            </div>

            {/* RIGHT — Sponsorship form */}
            <div
              className="p-6 sm:p-8"
              style={{
                background:
                  "color-mix(in srgb, var(--background-cream-alt) 60%, transparent)",
              }}
            >
              <p
                className="font-mono text-[10px] tracking-[0.3em] uppercase mb-1"
                style={{ color: "var(--accent-hex)" }}
              >
                SPONSORSHIP INQUIRY
              </p>
              <h3
                className="font-serif text-xl"
                style={{ color: "var(--foreground-dark)" }}
              >
                Tell us your goals
              </h3>
              <p
                className="mt-2 mb-6 text-sm leading-7"
                style={{ color: "var(--foreground-dark-muted)" }}
              >
                We&apos;ll propose a package that fits your brand and budget.
              </p>
              <SponsorForm />
            </div>
          </div>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
