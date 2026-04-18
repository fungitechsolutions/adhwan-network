// ─────────────────────────────────────────────────────────────────────────────
// LogoCloud.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Uses Next.js <Image> correctly: fixed height in px, width derived from
// the image's natural aspect ratio via fill=false + explicit dimensions.
// For logos we don't know dimensions ahead of time, so we use a wrapper div
// with a fixed height and let the image fill it proportionally via object-fit.
// ─────────────────────────────────────────────────────────────────────────────

import Image from "next/image";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { ibmPlexMono } from "@/font";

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
    <section
      className="relative border-y py-10"
      style={{
        borderColor: "var(--border)",
        background: "var(--background-alt)",
      }}
    >
      {/* Optional eyebrow label */}
      <p
        className={`${ibmPlexMono.className} mb-6 text-center text-[9px] tracking-[0.28em] uppercase`}
        style={{ color: "var(--foreground-muted)" }}
      >
        Partners &amp; Supporters
      </p>

      {/* Fade masks on left / right edges */}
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
            /*
             * Wrapper div: fixed height, auto width.
             * next/image needs either (width + height) or fill.
             * For SVG wordmarks with unknown aspect ratios we use
             * fill inside a sized container — cleanest Next.js pattern.
             */
            <div
              key={logo.alt}
              className="relative h-5 md:h-6"
              /*
               * min-w gives the container a sensible floor so very narrow
               * logos don't collapse. The actual rendered width is driven
               * by the image's natural aspect ratio via object-fit: contain.
               * We use a wide min so wordmarks always have room.
               */
              style={{ minWidth: "80px", width: "auto" }}
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                className="pointer-events-none select-none object-contain object-left"
                /*
                 * On a light background SVG logos that were designed dark
                 * look fine with no filter.
                 * Light-coloured logos (e.g. Vercel white) need to be darkened
                 * — opacity(0.55) + brightness(0) turns any logo into a clean
                 * dark silhouette that sits nicely on --background-alt.
                 * Adjust per logo in your actual project if needed.
                 */
                style={{ filter: "opacity(0.5) brightness(0)" }}
                sizes="120px"
                loading="lazy"
              />
            </div>
          ))}
        </InfiniteSlider>
      </div>
    </section>
  );
}
