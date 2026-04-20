"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { bebas, instrumentSerif, ibmPlexMono } from "../../font";
import { companyInfo } from "@/utils/company-info";

/**
 * CREAM SECTION — tokens used:
 *   bg:     var(--background-cream)
 *   text:   var(--foreground-dark) / var(--foreground-dark-muted)
 *   border: var(--border-cream)
 *   stats:  var(--background-cream-alt) cells, var(--secondary-hex) numbers
 *   accent: var(--accent-hex) orange — eyebrow, headline word, accent bar
 *
 * Changed from previous version:
 *   var(--foreground)       → var(--foreground-dark)
 *   var(--foreground-muted) → var(--foreground-dark-muted)
 *   var(--border)           → var(--border-cream)
 *   var(--background-alt)   → var(--background-cream-alt)  (stat cells)
 *   var(--accent-green)     → var(--secondary-hex)  (partner callout border)
 *   grid texture opacity    → 0.18 (border-cream is subtle, needs more opacity)
 */

const stats = [
  { value: companyInfo.foundedYear, label: "Founded" },
  { value: companyInfo.founderExperience, label: "Founder Experience" },
  { value: companyInfo.combinedAttendees, label: "Combined Attendees" },
  { value: companyInfo.majorFestivalsCount, label: "Major Festivals" },
];

const bio = [
  "Adhwan Network Pvt. Ltd. was founded in 2023 in Butwal with one conviction: western Nepal deserves world-class live music. We are a youth-driven events and cultural production company rooted on Kailash Path, Butwal-14, Rupandehi — the commercial heartland of Lumbini Province.",
  "The name Adhwan — meaning \u201cJourney\u201d in Sanskrit — is our philosophy. Every concert, every crowd, every artist we put on stage is a chapter in a larger story we are writing for Nepal\u2019s live music scene. From our very first show in December 2023, we have been building that story, one unforgettable night at a time.",
  "We are official partners of Aafno Tickets — Nepal\u2019s #1 online event ticketing platform — and hold active coordination partnerships with Butwal Sub-Metropolitan City and the Lumbini Province Tourism Council.",
];

export function AboutUs() {
  return (
    <SectionWrapper
      id="about"
      className="relative overflow-hidden py-24 sm:py-28"
      style={{ background: "var(--background-cream)" }}
    >
      {/* Subtle grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `linear-gradient(var(--border-cream) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-cream) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Faint orange glow — top right */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-96 w-[500px]"
        style={{
          background:
            "radial-gradient(ellipse at top right, color-mix(in srgb, var(--accent-hex) 10%, transparent) 0%, transparent 65%)",
        }}
      />

      <div className="relative">
        {/* ── Eyebrow ── */}
        <Reveal>
          <p
            className={`${ibmPlexMono.className} mb-14 text-[10px] tracking-[0.3em] uppercase`}
            style={{ color: "var(--accent-hex)" }}
          >
            Who We Are
          </p>
        </Reveal>

        {/* ── Main layout ── */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* Left — headline */}
          <Reveal>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2
                className={`${bebas.className} text-[clamp(3.5rem,7vw,6rem)] leading-[0.88] tracking-wide`}
                style={{ color: "var(--foreground-dark)" }}
              >
                The
                <br />
                <span style={{ color: "var(--accent-hex)" }}>Journey</span>
                <br />
                Company
              </h2>

              {/* Divider + Sanskrit note */}
              <div
                className="mt-7 flex items-center gap-4 border-t pt-6"
                style={{ borderColor: "var(--border-cream)" }}
              >
                <div
                  className="h-px w-6 shrink-0"
                  style={{ background: "var(--accent-hex)" }}
                />
                <p
                  className={`${ibmPlexMono.className} text-[10px] tracking-[0.18em] uppercase`}
                  style={{ color: "var(--foreground-dark-muted)" }}
                >
                  Adhwan — &ldquo;Journey&rdquo; in Sanskrit
                </p>
              </div>

              {/* Location tag */}
              <div className="mt-8 flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0"
                  style={{ color: "var(--foreground-dark-muted)" }}
                >
                  <path d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5Z" />
                  <circle cx="8" cy="6" r="1.5" />
                </svg>
                <div
                  className={`${ibmPlexMono.className} text-[10px] tracking-[0.12em] leading-relaxed`}
                  style={{ color: "var(--foreground-dark-muted)" }}
                >
                  <span className="whitespace-nowrap">
                    {companyInfo.addressLine1},
                  </span>
                  <br />
                  <span className="whitespace-nowrap">
                    {companyInfo.addressLine2}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — body copy */}
          <div className="flex flex-col gap-10">
            <div className="space-y-6">
              {bio.map((para, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p
                    className={`${instrumentSerif.className} text-[15px] sm:text-[16px] leading-[1.78]`}
                    style={{ color: "var(--foreground-dark-muted)" }}
                  >
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Partner callout */}
            <Reveal delay={0.18}>
              <div
                className="flex items-start gap-4 border-l-2 pl-5"
                style={{ borderColor: "var(--secondary-hex)" }}
              >
                <svg
                  aria-hidden="true"
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 shrink-0"
                  style={{ color: "var(--accent-hex)" }}
                >
                  <path d="M10 2h4v4M6 10L14 2M7 4H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9" />
                </svg>
                <div>
                  <p
                    className={`${ibmPlexMono.className} text-[10px] tracking-[0.2em] uppercase mb-1`}
                    style={{ color: "var(--foreground-dark-muted)" }}
                  >
                    Official Partners
                  </p>
                  <p
                    className={`${instrumentSerif.className} text-[14px] leading-snug`}
                    style={{ color: "var(--foreground-dark)" }}
                  >
                    Aafno Tickets · Butwal Sub-Metropolitan City · Lumbini
                    Province Tourism Council
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ── Stats ── */}
        <Reveal delay={0.2}>
          <div
            className="mt-14 grid grid-cols-2 gap-px sm:grid-cols-4 border-t pt-px"
            style={{
              background: "var(--border-cream)" /* gap-px hairlines */,
              borderColor: "var(--border-cream)",
            }}
          >
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col px-6 py-6"
                style={{ background: "var(--background-cream-alt)" }}
              >
                <p
                  className={`${bebas.className} text-[2.4rem] leading-none tracking-wide mb-1.5`}
                  style={{ color: "var(--secondary-hex)" }}
                >
                  {value}
                </p>
                <p
                  className={`${ibmPlexMono.className} text-[9px] tracking-[0.22em] uppercase`}
                  style={{ color: "var(--foreground-dark-muted)" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
