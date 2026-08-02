"use client";

import Image from "next/image";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { events } from "@/constants/mock";
import { easeOutExpo } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

const WORK = [
  {
    event: events.rewindFest,
    cover:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1000&q=75",
    body: "Analog heart. Digital edge. Brutal grooves and sharp-edged production for Butwal.",
  },
  {
    event: events.liveForLife,
    cover:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1000&q=75",
    body: "A community-first fundraiser with an uncompromising lineup for working musicians.",
  },
  {
    event: {
      ...events.rewindFest,
      id: "chill-music-fest",
      name: "Chill Music Fest",
      tagline: "Where the journey began.",
    },
    cover:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1000&q=75",
    body: "Our inaugural statement — 2,700 people proved Butwal was hungry for this.",
  },
  {
    event: {
      ...events.liveForLife,
      id: "rewind-sequel",
      name: "Rewind Sequel",
      tagline: "The next chapter.",
    },
    cover:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=1000&q=75",
    body: "Bigger stage. Bigger night. Still rooted on Kailash Path.",
  },
] as const;

export default function Events() {
  return (
    <section
      id="events"
      className="scroll-mt-20 bg-[var(--canvas)] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader
          eyebrow="Selected work"
          title="Helping crowds grow through better production"
          action={
            <InteractiveHoverButton href="/gallery">
              View gallery
            </InteractiveHoverButton>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {WORK.map((item, i) => (
            <motion.article
              key={item.event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: 0.06 * i,
                ease: easeOutExpo,
              }}
              className="overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--canvas-elevated)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={item.cover}
                  alt={item.event.name}
                  fill
                  className="object-cover opacity-90"
                  sizes="(min-width: 640px) 50vw, 100vw"
                  quality={75}
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
                  {item.event.name}
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-7 tracking-[-0.4px] text-[var(--ink)]">
                  {item.event.tagline}
                </h3>
                <p className="mt-2 text-sm leading-5 text-[var(--body)]">
                  {item.body}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("sponsor")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--link)]"
                >
                  Explore partnership
                  <ArrowRightIcon size={14} weight="bold" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
