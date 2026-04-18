"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { bebas, instrumentSerif, ibmPlexMono } from "../../font";

/**
 * All colours reference CSS variables from site-theme.ts / globals.css.
 * To change the palette, edit site-theme.ts only.
 *
 * Key substitutions:
 *  #0a0a0a                  → var(--background) / var(--background-alt)
 *  rgba(255,255,255,0.92)   → var(--foreground)
 *  rgba(255,255,255,0.48)   → var(--foreground-muted)
 *  rgba(255,255,255,0.35)   → var(--foreground-muted)
 *  rgba(255,255,255,0.07)   → var(--border)
 *  rgba(255,255,255,0.05)   → var(--border)  (gap-px grid colour)
 *  rgba(10,10,10,0.7)       → var(--background)/80  (image overlay)
 *  var(--accent-hex)        → unchanged
 */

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
  imageUrl: "/assets/ashok-thapa.jpeg",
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
  const imageRef = useRef<HTMLDivElement>(null);
  const imageInView = useInView(imageRef, { once: true, margin: "-60px" });

  return (
    <section
      id="founder"
      className="relative py-24 px-4 sm:px-6 lg:px-12 overflow-hidden"
      style={{ background: "var(--background-alt)" }}
    >
      {/* Top rule */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "var(--border)" }}
      />

      {/* Faint cyan glow — bottom left */}
      <div
        className="absolute bottom-0 left-0 w-[480px] h-80 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, color-mix(in srgb, var(--accent-hex) 10%, transparent) 0%, transparent 65%)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* ── Eyebrow ── */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`${ibmPlexMono.className} text-[10px] tracking-[0.3em] uppercase mb-14`}
          style={{ color: "var(--accent-hex)" }}
        >
          The Founder
        </motion.p>

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 lg:gap-20 items-start">
          {/* ── Left: Portrait ── */}
          <motion.div
            ref={imageRef}
            initial={{ opacity: 0, x: -24 }}
            animate={imageInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-3/4 overflow-hidden">
              {/* Corner accents */}
              <div
                className="absolute top-0 left-0 w-8 h-8 z-10 pointer-events-none"
                style={{
                  borderTop: "1.5px solid var(--accent-hex)",
                  borderLeft: "1.5px solid var(--accent-hex)",
                }}
              />
              <div
                className="absolute bottom-0 right-0 w-8 h-8 z-10 pointer-events-none"
                style={{
                  borderBottom: "1.5px solid var(--accent-hex)",
                  borderRight: "1.5px solid var(--accent-hex)",
                }}
              />

              <Image
                src={founder.imageUrl}
                alt={`Portrait of ${founder.name}`}
                fill
                className="object-cover object-top"
                style={{ filter: "grayscale(20%) contrast(1.05)" }}
                sizes="(max-width: 1024px) 100vw, 380px"
                priority
              />

              {/* Subtle gradient at image bottom — matches section bg */}
              <div
                className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, color-mix(in srgb, var(--background-alt) 75%, transparent) 0%, transparent 100%)",
                }}
              />
            </div>

            {/* Name plate */}
            <div
              className="mt-5 pt-5 border-t"
              style={{ borderColor: "var(--border)" }}
            >
              <p
                className={`${bebas.className} text-2xl tracking-wide leading-none`}
                style={{ color: "var(--foreground)" }}
              >
                {founder.name}
              </p>
              <p
                className={`${ibmPlexMono.className} text-[10px] tracking-[0.15em] mt-1.5`}
                style={{ color: "var(--foreground-muted)" }}
              >
                {founder.title}
              </p>
              <p
                className={`${ibmPlexMono.className} text-[10px] tracking-widest`}
                style={{ color: "var(--foreground-muted)" }}
              >
                {founder.company}
              </p>
            </div>
          </motion.div>

          {/* ── Right: Content ── */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={stagger}
          >
            {/* Name heading */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <h2
                className={`${bebas.className} text-[clamp(3rem,5.5vw,5rem)] leading-none tracking-wide`}
                style={{ color: "var(--foreground)" }}
              >
                {founder.name}
              </h2>
              <div className="flex items-center gap-3 mt-2">
                <div
                  className="h-px w-8"
                  style={{ background: "var(--accent-hex)" }}
                />
                <p
                  className={`${ibmPlexMono.className} text-[11px] tracking-[0.2em] uppercase`}
                  style={{ color: "var(--foreground-muted)" }}
                >
                  {founder.title} — {founder.company}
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
                className={`${instrumentSerif.className} text-[18px] sm:text-[20px] italic leading-[1.6]`}
                style={{ color: "var(--foreground)" }}
              >
                &ldquo;{founder.quote}&rdquo;
              </p>
            </motion.blockquote>

            {/* Bio paragraphs */}
            <div className="space-y-5 mb-12">
              {founder.bio.map((para, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`${instrumentSerif.className} text-[15px] sm:text-[16px] leading-[1.75]`}
                  style={{ color: "var(--foreground-muted)" }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Key facts grid */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-px"
              style={{ background: "var(--border)" }} /* gap lines */
            >
              {founder.facts.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col px-5 py-4"
                  style={{ background: "var(--background)" }}
                >
                  <p
                    className={`${bebas.className} text-[2rem] leading-none tracking-wide mb-1.5`}
                    style={{ color: "var(--secondary-hex)" }}
                  >
                    {value}
                  </p>
                  <p
                    className={`${ibmPlexMono.className} text-[9px] tracking-[0.2em] uppercase`}
                    style={{ color: "var(--foreground-muted)" }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
