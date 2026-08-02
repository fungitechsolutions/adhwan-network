import Image from "next/image";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

const logos = [
  { src: "/sponsor-logos/nvidia-wordmark.svg", alt: "Nvidia" },
  { src: "/sponsor-logos/supabase-wordmark.svg", alt: "Supabase" },
  { src: "/sponsor-logos/openai-wordmark.svg", alt: "OpenAI" },
  { src: "/sponsor-logos/turso-wordmark.svg", alt: "Turso" },
  { src: "/sponsor-logos/vercel-wordmark.svg", alt: "Vercel" },
  { src: "/sponsor-logos/github-wordmark.svg", alt: "GitHub" },
  { src: "/sponsor-logos/claude-wordmark.svg", alt: "Claude AI" },
  { src: "/sponsor-logos/clerk-wordmark.svg", alt: "Clerk" },
];

export function LogoCloud() {
  return (
    <section className="border-y border-[var(--hairline)] bg-[var(--canvas)] py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
          Partners &amp; supporters
        </p>

        <div
          className="relative overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <InfiniteSlider gap={56} reverse speed={70} speedOnHover={20}>
            {logos.map((logo) => (
              <div
                key={logo.alt}
                className="relative h-5 md:h-6"
                style={{ minWidth: "80px", width: "auto" }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="pointer-events-none select-none object-contain object-left brightness-0 invert opacity-40"
                  sizes="120px"
                  loading="lazy"
                />
              </div>
            ))}
          </InfiniteSlider>
        </div>
      </div>
    </section>
  );
}
