"use client";

import { SectionWrapper } from "@/components/ui/SectionWrapper";
import {
  InstagramLogoIcon,
  YoutubeLogoIcon,
  FacebookLogoIcon,
  TiktokLogoIcon,
} from "@phosphor-icons/react";
import { companyInfo } from "@/utils/company-info";
import { bebas } from "@/font";
import Link from "next/link";

/**
 * All colours reference CSS variables from site-theme.ts / globals.css.
 *
 * Wordmark approach: large Bebas Neue text, coloured with --foreground but
 * at very low opacity so it reads as a ghost watermark. No external library
 * needed — pure CSS. The text is non-interactive (pointer-events-none) and
 * slightly cropped at the bottom via overflow-hidden for the "cut off" feel
 * many modern footers use.
 */

export function Footer() {
  return (
    <footer
      className="mt-auto border-t"
      style={{
        borderColor: "var(--border)",
        background: "var(--background-alt)",
      }}
    >
      <SectionWrapper id="contact" className="pt-14 pb-0">
        {/* ── Main grid ── */}
        <div className="grid gap-10 sm:grid-cols-2">
          {/* Contact */}
          <div className="space-y-4">
            <h2
              className={`${bebas.className} text-4xl tracking-[0.08em]`}
              style={{ color: "var(--foreground)" }}
            >
              Contact
            </h2>
            <p
              className="max-w-prose text-sm leading-7"
              style={{ color: "var(--foreground-muted)" }}
            >
              For bookings, partnerships, and sponsorships — reach out. We reply
              fast, we move faster.
            </p>
            <div
              className="flex flex-col gap-2 text-sm"
              style={{ color: "var(--foreground-muted)" }}
            >
              <a
                href={`mailto:${companyInfo.contactEmail}`}
                className="w-fit pb-1 tracking-[0.14em] transition-opacity hover:opacity-70"
                style={{ borderBottom: "1px solid var(--accent-hex)" }}
              >
                {companyInfo.contactEmail}
              </a>
              <span>{companyInfo.fullLocation}</span>
              <a
                href="tel:+9779800000000"
                className="w-fit transition-colors"
                style={{ color: "var(--foreground-muted)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "var(--foreground)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "var(--foreground-muted)")
                }
              >
                {companyInfo.contactNumber}
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3
              className="text-xl font-serif"
              style={{ color: "var(--foreground)" }}
            >
              Social
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <SocialIcon href={companyInfo.facebookLink} label="Facebook">
                <FacebookLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="Instagram">
                <InstagramLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href={companyInfo.youtubeLink} label="YouTube">
                <YoutubeLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="TikTok">
                <TiktokLogoIcon weight="bold" />
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          className="mt-10 flex flex-col gap-2 border-t pt-5 pb-5 text-xs tracking-[0.22em] sm:flex-row sm:items-center sm:justify-between"
          style={{
            borderColor: "var(--border)",
            color: "var(--foreground-muted)",
          }}
        >
          <p>
            © {new Date().getFullYear()} Adhwan Network. All rights reserved.
          </p>
          <p style={{ color: "var(--foreground-muted)" }}>
            Butwal · Lumbini Province · Nepal
          </p>
        </div>

        {/* ── Ghost wordmark ── */}
        {/*
          Technique: Bebas Neue at a massive clamp size.
          Color is --foreground at 7% opacity — visible enough to read,
          invisible enough to feel like texture.
          overflow-hidden on the wrapper clips the descender so the text
          bleeds off the bottom edge, which is the effect you're after.
          User-select and pointer-events are disabled so it never interferes.
        */}
        <div
          className="pointer-events-none select-none overflow-hidden -mx-4 sm:-mx-6 lg:-mx-8"
          aria-hidden="true"
          /*
           * Negative bottom margin pulls the section wrapper's padding back
           * so the wordmark sits flush with the footer's bottom edge.
           */
          style={{ marginBottom: "-2px" }}
        >
          <p
            className={`${bebas.className} leading-[0.82] tracking-[0.06em] whitespace-nowrap text-center`}
            style={{
              fontSize: "clamp(3rem, 14vw, 11rem)",
              color: "var(--foreground)",
              opacity: 0.07,
              /*
               * Slight vertical crop: show roughly 75% of the cap height.
               * Achieved with a top padding offset and clipping the overflow.
               */
            }}
          >
            ADHWAN NETWORK
          </p>
        </div>
      </SectionWrapper>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-none transition-colors focus-visible:outline-none focus-visible:ring-1"
      style={{
        border: "1px solid var(--border)",
        background: "var(--card-tint)",
        color: "var(--foreground-muted)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "var(--foreground-muted)";
        el.style.color = "var(--foreground)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "var(--border)";
        el.style.color = "var(--foreground-muted)";
      }}
    >
      {children}
    </Link>
  );
}
