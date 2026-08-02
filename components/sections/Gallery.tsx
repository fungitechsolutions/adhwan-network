"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const PROJECTS = [
  {
    title: "Festival nights",
    description:
      "Crowds, lights, and the moment the room tips — captured from the floor at Adhwan nights.",
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80",
    color: "#111111",
  },
  {
    title: "Stage craft",
    description:
      "Performers under hard light and haze — the craft that makes a set feel inevitable.",
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80",
    color: "#141414",
  },
  {
    title: "Silhouette sets",
    description:
      "Shapes against the wash — when the silhouette says more than the face.",
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80",
    color: "#171717",
  },
  {
    title: "Packed rooms",
    description:
      "Shoulder to shoulder in rooms that hold — energy that only live music makes.",
    src: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=1200&q=80",
    color: "#1a1a1a",
  },
  {
    title: "In the crowd",
    description:
      "Hands up, voices with the chorus — the view from inside the night.",
    src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=80",
    color: "#121212",
  },
  {
    title: "Open air",
    description:
      "Outdoor stages and open sky — nights that spill past the venue walls.",
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80",
    color: "#151515",
  },
] as const;

export default function GallerySection() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="gallery"
      className="scroll-mt-20 bg-[var(--canvas)] pt-24 sm:pt-32"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="In the crowd"
          title="Moments from the floor"
          description="Scroll to stack through nights on the floor — or open the full gallery."
          action={
            <InteractiveHoverButton href="/gallery">
              Open full gallery
            </InteractiveHoverButton>
          }
        />
      </div>

      <div ref={container} className="relative mt-8">
        {PROJECTS.map((project, i) => {
          const targetScale = 1 - (PROJECTS.length - i) * 0.05;
          return (
            <StackCard
              key={project.src}
              i={i}
              title={project.title}
              description={project.description}
              url={project.src}
              color={project.color}
              progress={scrollYProgress}
              range={[i * 0.2, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}

function StackCard({
  i,
  title,
  description,
  url,
  color,
  progress,
  range,
  targetScale,
}: {
  i: number;
  title: string;
  description: string;
  url: string;
  color: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.35, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky top-16 flex h-screen items-center justify-center sm:top-[72px]"
    >
      <motion.article
        style={{
          backgroundColor: color,
          scale,
          top: `calc(-4vh + ${i * 22}px)`,
        }}
        className="relative flex h-[min(62vh,480px)] w-[min(92vw,900px)] origin-top flex-col overflow-hidden rounded-xl border border-[var(--hairline)] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.45)] sm:h-[min(58vh,520px)] sm:flex-row sm:gap-8 sm:p-6 lg:p-8"
      >
        <div className="relative z-10 flex shrink-0 flex-col justify-between gap-4 px-2 pb-3 pt-2 sm:w-[38%] sm:px-0 sm:pb-0 sm:pt-1">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wide text-[var(--mute)]">
              {String(i + 1).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.6px] text-[var(--ink)] sm:text-3xl">
              {title}
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--body)]">
              {description}
            </p>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden rounded-lg">
          <motion.div className="relative h-full w-full" style={{ scale: imageScale }}>
            <Image
              src={url}
              alt={title}
              fill
              className="object-cover opacity-90"
              sizes="(min-width: 900px) 540px, 90vw"
              quality={75}
              priority={i < 2}
            />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}
