"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const CHAPTERS = [
  {
    id: "chill-music-fest",
    year: "2023",
    date: "Dec 2023",
    title: "Chill Music Fest",
    badge: "Inaugural Edition",
    attendees: "2,700+",
    blurb: "Where everything started — four acts, one hungry city.",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&q=75",
    status: "past" as const,
  },
  {
    id: "rewind-fest",
    year: "2024",
    date: "May 2024",
    title: "Rewind Fest",
    badge: "The Edge — 25 Years",
    attendees: "2,400+",
    blurb: "Nepal rock history celebrated on a Butwal stage.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900&q=75",
    status: "past" as const,
  },
  {
    id: "rewind-sequel",
    year: "2026",
    date: "Apr 2026",
    title: "Rewind Sequel",
    badge: "Next Chapter",
    attendees: "TBA",
    blurb: "Bigger. Louder. Still Butwal.",
    image:
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=900&q=75",
    status: "upcoming" as const,
  },
  {
    id: "pokhara",
    year: "2026+",
    date: "Late 2026",
    title: "Pokhara Chapter",
    badge: "Expansion",
    attendees: "Soon",
    blurb: "Same fire, new ground beyond Lumbini.",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=900&q=75",
    status: "upcoming" as const,
  },
] as const;

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="scroll-mt-20 bg-[var(--canvas)] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
        >
          <SectionHeader
            eyebrow="The stages we've built"
            title="The journey so far"
            description="From the first night in Butwal to the chapters still ahead — a chronological look at how Adhwan grew."
          />
        </motion.div>

        <div className="relative mt-16">
          {/* Vertical spine */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-4 w-px bg-[var(--hairline)] md:left-1/2 md:-translate-x-px"
          />

          <ol className="relative flex flex-col gap-12 md:gap-16">
            {CHAPTERS.map((chapter, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.li
                  key={chapter.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.06 * i,
                    ease: easeOutExpo,
                  }}
                  className="relative grid md:grid-cols-2 md:gap-12"
                >
                  {/* Node on the spine */}
                  <div
                    aria-hidden
                    className="absolute top-6 left-4 z-10 flex size-3 -translate-x-1/2 items-center justify-center md:left-1/2"
                  >
                    <span
                      className={`size-3 rounded-full ring-4 ring-[var(--canvas)] ${
                        chapter.status === "upcoming"
                          ? "bg-[var(--link)]"
                          : "bg-[var(--ink)]"
                      }`}
                    />
                  </div>

                  {/* Spacer column (desktop alternating) */}
                  <div
                    className={`hidden md:block ${isLeft ? "md:order-2" : "md:order-1"}`}
                  />

                  {/* Content card */}
                  <article
                    className={`ml-10 md:ml-0 ${
                      isLeft
                        ? "md:order-1 md:pr-8 md:text-right"
                        : "md:order-2 md:pl-8 md:text-left"
                    }`}
                  >
                    <div
                      className={`overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--canvas-elevated)] text-left ${
                        isLeft ? "md:ml-auto" : ""
                      } md:max-w-md`}
                    >
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={chapter.image}
                          alt={chapter.title}
                          fill
                          className="object-cover opacity-90"
                          sizes="(min-width: 768px) 28vw, 100vw"
                          quality={70}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--canvas)]/80 to-transparent" />
                        <p className="absolute bottom-3 left-4 font-mono text-xs font-medium uppercase tracking-wide text-[var(--ink)]">
                          {chapter.date}
                        </p>
                      </div>
                      <div className="p-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-2xl font-semibold tracking-[-0.4px] text-[var(--ink)]">
                            {chapter.year}
                          </p>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                              chapter.status === "upcoming"
                                ? "border-[var(--link)]/40 bg-[var(--link-soft)] text-[var(--link)]"
                                : "border-[var(--hairline)] bg-[var(--canvas)] text-[var(--mute)]"
                            }`}
                          >
                            {chapter.status === "upcoming"
                              ? "Upcoming"
                              : "Completed"}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-semibold tracking-[-0.4px] text-[var(--ink)]">
                          {chapter.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-[var(--mute)]">
                          {chapter.badge} · {chapter.attendees}
                        </p>
                        <p className="mt-2 text-sm leading-5 text-[var(--body)]">
                          {chapter.blurb}
                        </p>
                      </div>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
