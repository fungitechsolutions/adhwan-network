import { Reveal } from "@/components/ui/Reveal";
import { SponsorForm } from "@/components/ui/SponsorForm";
import { WaveLines } from "@/components/ui/WaveLines";
import { companyInfo } from "@/utils/company-info";

export function SponsorUs() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 pt-10 pb-28 sm:pb-40"
    >
      <WaveLines className="top-0" />
      <div className="shell relative z-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-end">
          <div>
            <h2 className="display text-[clamp(3.5rem,11vw,10rem)] leading-none">
              Let&apos;s talk
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8">
              Want to sponsor a show, bring an artist to Butwal or play one of
              our stages? Fill in the ticket and tell us what you have in mind.
            </p>
          </div>
          <address className="space-y-3 text-base leading-6 not-italic">
            <a
              href={`mailto:${companyInfo.contactEmail}`}
              className="focus-ring inline-block py-1 font-semibold break-all underline decoration-[var(--brand-green)] underline-offset-4"
            >
              {companyInfo.contactEmail}
            </a>
            <p>
              {companyInfo.addressLine1}
              <br />
              {companyInfo.addressLine2}
            </p>
          </address>
        </div>
        <Reveal className="mt-12 sm:mt-16">
          <SponsorForm />
        </Reveal>
      </div>
    </section>
  );
}
