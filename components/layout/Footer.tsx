"use client";

import {
  InstagramLogoIcon,
  YoutubeLogoIcon,
  FacebookLogoIcon,
  TiktokLogoIcon,
} from "@phosphor-icons/react";
import { companyInfo } from "@/utils/company-info";
import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      className="mt-auto border-t border-[var(--hairline)] bg-[var(--canvas)]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
              Adhwan Network
            </p>
            <h2 className="mt-3 max-w-md text-[32px] font-semibold leading-10 tracking-[-1.28px] text-[var(--ink)]">
              Let&apos;s build the next night.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-5 text-[var(--body)]">
              Sponsorships, bookings, and collaborations for live music in
              Butwal and beyond.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
                Contact
              </p>
              <a
                href={`mailto:${companyInfo.contactEmail}`}
                className="mt-3 block text-sm text-[var(--body)] underline underline-offset-4 transition-colors hover:text-[var(--link)]"
              >
                {companyInfo.contactEmail}
              </a>
              <a
                href={`tel:${companyInfo.contactNumber.replace(/\s/g, "")}`}
                className="mt-2 block text-sm text-[var(--body)]"
              >
                {companyInfo.contactNumber}
              </a>
            </div>
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
                Location
              </p>
              <p className="mt-3 text-sm leading-5 text-[var(--body)]">
                {companyInfo.addressLine1}
                <br />
                {companyInfo.addressLine2}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-[var(--hairline)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--mute)]">
            © {new Date().getFullYear()} {companyInfo.name}
          </p>
          <div className="flex flex-wrap gap-2">
            <SocialIcon href={companyInfo.facebookLink} label="Facebook">
              <FacebookLogoIcon weight="bold" size={16} />
            </SocialIcon>
            <SocialIcon
              href={companyInfo.instagramLink || "#"}
              label="Instagram"
            >
              <InstagramLogoIcon weight="bold" size={16} />
            </SocialIcon>
            <SocialIcon href={companyInfo.youtubeLink} label="YouTube">
              <YoutubeLogoIcon weight="bold" size={16} />
            </SocialIcon>
            <SocialIcon href={companyInfo.tiktokLink || "#"} label="TikTok">
              <TiktokLogoIcon weight="bold" size={16} />
            </SocialIcon>
          </div>
        </div>
      </div>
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
      href={href || "#"}
      target="_blank"
      aria-label={label}
      className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--canvas-elevated)] text-[var(--ink)] transition-colors hover:border-[var(--mute)]"
    >
      {children}
    </Link>
  );
}
