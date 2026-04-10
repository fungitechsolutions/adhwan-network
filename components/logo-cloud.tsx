import { InfiniteSlider } from "@/components/ui/infinite-slider";

export function LogoCloud() {
  return (
    <div className="mask-[linear-gradient(to_right,transparent,black,transparent)] overflow-hidden py-4">
      <InfiniteSlider gap={42} reverse speed={80} speedOnHover={25}>
        {logos.map((logo) => (
          <img
            alt={logo.alt}
            className="pointer-events-none h-4 select-none md:h-5 dark:brightness-0 dark:invert"
            height="auto"
            key={`logo-${logo.alt}`}
            loading="lazy"
            src={logo.src}
            width="auto"
          />
        ))}
      </InfiniteSlider>
    </div>
  );
}

const logos = [
  {
    src: "/sponsor-logos/nvidia-wordmark.svg",
    alt: "Nvidia Logo",
  },
  {
    src: "/sponsor-logos/supabase-wordmark.svg",
    alt: "Supabase Logo",
  },
  {
    src: "/sponsor-logos/openai-wordmark.svg",
    alt: "OpenAI Logo",
  },
  {
    src: "/sponsor-logos/turso-wordmark.svg",
    alt: "Turso Logo",
  },
  {
    src: "/sponsor-logos/vercel-wordmark.svg",
    alt: "Vercel Logo",
  },
  {
    src: "/sponsor-logos/github-wordmark.svg",
    alt: "GitHub Logo",
  },
  {
    src: "/sponsor-logos/claude-wordmark.svg",
    alt: "Claude AI Logo",
  },
  {
    src: "/sponsor-logos/clerk-wordmark.svg",
    alt: "Clerk Logo",
  },
];
