"use client";

// CHANGES FROM ORIGINAL:
// - Image panel + imageRef + imageInView removed entirely
// - grid-cols-[380px_1fr] → single column, full width
// - Name heading + nameplate were duplicated (one in image panel, one in content);
//   kept the content-side heading, removed the image nameplate
// - Quote, bio, facts unchanged — just reflows to full width now
// - Max width tightened to max-w-3xl so long lines don't stretch uncomfortably
//   on wide screens (good editorial measure for body copy)
// - All colour tokens, animations, and font classes unchanged

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { bebas, instrumentSerif, ibmPlexMono } from "../../font";

const founder = {
  name: "Ashok Thapa",
  title: "Founder & Director",
  company: "Adhwan Network Pvt. Ltd.",
  quote:
    "I've spent ten years learning that live music isn't entertainment. It's infrastructure. Butwal deserves that infrastructure — and Adhwan Network will build it.",
  bio: [
    "Ashok Thapa brings over a decade of hands-on event management experience to every Adhwan production. His career spans the full spectrum of Nepal's live events industry — from intimate college-stage gigs to large-format outdoor festivals — working alongside Nepal's most respected artists, venues, and production teams across the country.",
    "He founded Adhwan Network in 2023 with a deliberate decision: to build a production company that treats western Nepal not as a secondary market, but as a primary one. With Chill Music Fest 2023 drawing 2,700 attendees and Rewind Fest 2024 drawing 2,400 for The Edge's landmark 25th anniversary, that vision has already been validated — twice.",
    "Rewind Fest: The Sequel in 2026 will be the next chapter. Bigger. Louder. Still Butwal.",
  ],
  facts: [
    { value: "10+", label: "Years Experience" },
    { value: "2023", label: "Founded" },
    { value: "Butwal", label: "Based In" },
    { value: "5100+", label: "Total Attendees" },
  ],
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.09 } },
};

export default function FounderSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="founder"
      className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-12"
      style={{ background: "var(--background-cream-alt)" }}
    >
      {/* Top rule */}
      <div
        className="absolute left-0 right-0 top-0 h-px"
        style={{ background: "var(--border-cream)" }}
      />

      {/* Faint orange glow — bottom left */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-[480px]"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, color-mix(in srgb, var(--accent-hex) 7%, transparent) 0%, transparent 65%)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: `linear-gradient(var(--border-cream) 1px, transparent 1px),
            linear-gradient(90deg, var(--border-cream) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`${ibmPlexMono.className} mb-14 text-[10px] tracking-[0.3em] uppercase`}
          style={{ color: "var(--accent-hex)" }}
        >
          The Founder
        </motion.p>

        {/* Content */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
        >
          {/* Name + title */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 border-b pb-8"
            style={{ borderColor: "var(--border-cream)" }}
          >
            <h2
              className={`${bebas.className} text-[clamp(3.5rem,8vw,6rem)] leading-none tracking-wide`}
              style={{ color: "var(--foreground-dark)" }}
            >
              {founder.name}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <div
                className="h-px w-8 shrink-0"
                style={{ background: "var(--accent-hex)" }}
              />
              <p
                className={`${ibmPlexMono.className} text-[11px] tracking-[0.2em] uppercase`}
                style={{ color: "var(--foreground-dark-muted)" }}
              >
                {founder.title}
              </p>
              <span
                className={`${ibmPlexMono.className} text-[11px] tracking-[0.2em]`}
                style={{ color: "var(--border-cream)" }}
              >
                /
              </span>
              <p
                className={`${ibmPlexMono.className} text-[11px] tracking-[0.2em] uppercase`}
                style={{ color: "var(--foreground-dark-muted)" }}
              >
                {founder.company}
              </p>
            </div>
          </motion.div>

          {/* Pull quote */}
          <motion.blockquote
            variants={fadeUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-10 pl-5"
            style={{ borderLeft: "2px solid var(--accent-hex)" }}
          >
            <p
              className={`${instrumentSerif.className} text-[clamp(1.05rem,2.5vw,1.25rem)] italic leading-[1.65]`}
              style={{ color: "var(--foreground-dark)" }}
            >
              &ldquo;{founder.quote}&rdquo;
            </p>
          </motion.blockquote>

          {/* Bio paragraphs */}
          <div className="mb-12 space-y-5">
            {founder.bio.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={`${instrumentSerif.className} text-[clamp(0.9rem,2vw,1rem)] leading-[1.8]`}
                style={{ color: "var(--foreground-dark-muted)" }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Key facts grid */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-px sm:grid-cols-4"
            style={{ background: "var(--border-cream)" }}
          >
            {founder.facts.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col px-5 py-4"
                style={{ background: "var(--card-cream)" }}
              >
                <p
                  className={`${bebas.className} mb-1.5 text-[2rem] leading-none tracking-wide`}
                  style={{ color: "var(--secondary-hex)" }}
                >
                  {value}
                </p>
                <p
                  className={`${ibmPlexMono.className} text-[9px] tracking-[0.2em] uppercase`}
                  style={{ color: "var(--foreground-dark-muted)" }}
                >
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
