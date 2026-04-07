"use client";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import {
  InstagramLogoIcon,
  YoutubeLogoIcon,
  FacebookLogoIcon,
  TiktokLogoIcon,
} from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <SectionWrapper id="contact" className="py-12">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-heading text-4xl tracking-[0.08em]">CONTACT</h2>
            <p className="max-w-prose text-sm leading-7 text-muted-foreground">
              For bookings, partnerships, and sponsorships — reach out. We reply
              fast, we move faster.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <a
                href="mailto:hello@adhwan.network"
                className="inline-flex w-fit items-center border-b border-(--accent-hex) pb-1 tracking-[0.14em]"
              >
                hello@adhwan.network
              </a>
              <p>Butwal, Lumbini, Nepal</p>
              <a
                href="tel:+9779800000000"
                className="inline-flex w-fit hover:text-foreground"
              >
                +977 9800000000
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-xl">Social</h3>
            <div className="flex items-center gap-3">
              <SocialIcon href="#" label="Facebook">
                <FacebookLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="Instagram">
                <InstagramLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="YouTube">
                <YoutubeLogoIcon weight="bold" />
              </SocialIcon>
              <SocialIcon href="#" label="Tiktok">
                <TiktokLogoIcon weight="bold" />
              </SocialIcon>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs tracking-[0.22em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Adhwan Network. All rights reserved.
          </p>
          <p>Built for a dark, brutalist festival pulse.</p>
        </div>
        <div className="pointer-events-none relative overflow-hidden bg-card/20 md:px-5 py-7 md:text-center mx-auto">
          <div className="absolute inset-0 opacity-[0.14]" />
          <p className="relative font-heading text-[60px] leading-none tracking-[0.40em] md:tracking-[0.14em] text-foreground/10 sm:text-[100px] md:text-[120px] mx-auto">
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
    <a
      href={href}
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-none border border-border bg-background/30 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-(--secondary-hex)/40"
    >
      {children}
    </a>
  );
}
