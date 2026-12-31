import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  TiktokLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Wordmark } from "@/components/ui/Wordmark";
import { navLinks } from "@/constants/nav";
import { companyInfo } from "@/utils/company-info";

const socials = [
  { label: "Instagram", href: companyInfo.instagramLink, Icon: InstagramLogoIcon },
  { label: "TikTok", href: companyInfo.tiktokLink, Icon: TiktokLogoIcon },
  { label: "YouTube", href: companyInfo.youtubeLink, Icon: YoutubeLogoIcon },
  { label: "Facebook", href: companyInfo.facebookLink, Icon: FacebookLogoIcon },
];

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto overflow-hidden bg-[#0b0c0e] pt-16 sm:pt-24">
      <div className="shell grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div>
          <h2 className="sr-only">Follow us</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring group flex items-center gap-4 py-2.5"
                >
                  <Icon
                    aria-hidden
                    className="size-9 shrink-0 text-[var(--brand-green)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-12 group-hover:scale-125 motion-reduce:transition-none sm:size-11"
                  />
                  <span className="display text-[clamp(2.25rem,4.6vw,4rem)]">
                    <RollText>{label}</RollText>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 text-lg">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="focus-ring inline-block py-2 font-medium"
                >
                  <RollText>{l.label}</RollText>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="shell mt-16 flex flex-wrap items-center justify-between gap-x-10 gap-y-6 text-base leading-6 sm:mt-24">
        <Image
          src="/assets/logo.png"
          alt="Adhwan Network"
          width={1170}
          height={485}
          sizes="150px"
          className="h-auto w-[140px]"
        />
        <p className="text-[var(--body)] sm:mr-auto">
          {companyInfo.addressLine1}
          <br />
          {companyInfo.addressLine2}
          <br />
          © {new Date().getFullYear()} {companyInfo.name}
        </p>
        <a
          href="#"
          aria-label="Back to the top"
          className="btn-fill focus-ring flex size-14 items-center justify-center rounded-full border border-white/60"
        >
          <ArrowUpIcon size={24} aria-hidden />
        </a>
      </div>

      <div className="shell mt-10 pb-6 sm:pb-8">
        <Wordmark className="display block aspect-[3/1] w-full" />
      </div>
    </footer>
  );
}

/** Text that rolls up to a green copy of itself on hover. */
function RollText({ children }: { children: string }) {
  return (
    <span className="roll-text" data-text={children}>
      <span>{children}</span>
    </span>
  );
}
