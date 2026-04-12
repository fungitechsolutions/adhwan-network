"use client";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import {
  InstagramLogoIcon,
  YoutubeLogoIcon,
  FacebookLogoIcon,
  TiktokLogoIcon,
} from "@phosphor-icons/react";
import { TextHoverEffect } from "../ui/text-hover-effect";
import { companyInfo } from "@/utils/company-info";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <SectionWrapper id="contact" className="py-12">
        {/* Main grid */}
        <div className="grid gap-10 sm:grid-cols-2">
          {/* Contact */}
          <div className="space-y-4">
            <h2 className="font-heading text-4xl tracking-[0.08em]">CONTACT</h2>
            <p className="max-w-prose text-sm leading-7 text-muted-foreground">
              For bookings, partnerships, and sponsorships — reach out. We reply
              fast, we move faster.
            </p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a
                href={`mailto:${companyInfo.contactEmail}`}
                className="w-fit border-b border-(--accent-hex) pb-1 tracking-[0.14em] transition-opacity hover:opacity-70"
              >
                {companyInfo.contactEmail}
              </a>
              <span>{companyInfo.fullLocation}</span>

              <a
                href="tel:+9779800000000"
                className="w-fit transition-colors hover:text-foreground"
              >
                {companyInfo.contactNumber}
              </a>
            </div>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl">Social</h3>
            <div className="flex flex-wrap items-center gap-3">
              <SocialIcon href="#" label="Facebook">
                <FacebookLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="Instagram">
                <InstagramLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="YouTube">
                <YoutubeLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="TikTok">
                <TiktokLogoIcon weight="bold" />
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs tracking-[0.22em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Adhwan Network. All rights reserved.
          </p>
        </div>

        {/* Wordmark */}
        <div className="pointer-events-none mt-6 overflow-hidden">
          {/* <p className="font-heading text-[clamp(2.5rem,10vw,7.5rem)] leading-none tracking-[0.14em] text-foreground/10 sm:text-center">
            ADHWAN NETWORK
          </p> */}

          <TextHoverEffect text="ADHWAN NETWORK" duration={400} />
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
    <a
      href={href}
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-none border border-border bg-background/30 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-(--secondary-hex)/40"
    >
      {children}
    </a>
  );
}
