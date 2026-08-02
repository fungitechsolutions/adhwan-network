"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const founder = {
  name: "Ashok Thapa",
  title: "Founder & Director",
  quote:
    "I've spent ten years learning that live music isn't entertainment. It's infrastructure. Butwal deserves that infrastructure — and Adhwan Network will build it.",
  bio: "Ashok Thapa brings over a decade of hands-on event management to every Adhwan production — from college gigs to outdoor festivals. He founded Adhwan in 2023 to treat western Nepal as a primary market, not a secondary one.",
  facts: [
    { value: "10+", label: "Years" },
    { value: "2023", label: "Founded" },
    { value: "5,100+", label: "Attendees" },
    { value: "Butwal", label: "Based" },
  ],
};

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="scroll-mt-20 bg-[var(--canvas)] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-xl border border-[var(--hairline)] lg:mx-0"
        >
          <Image
            src="/assets/ashok-thapa.jpeg"
            alt="Ashok Thapa, Founder of Adhwan Network"
            fill
            className="object-cover"
            sizes="420px"
            quality={80}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-black/45"
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 z-[1] bg-gradient-to-t from-[var(--canvas)] via-[var(--canvas)]/70 to-transparent p-6">
            <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
              {founder.title}
            </p>
            <p className="mt-1 text-2xl font-semibold tracking-[-0.4px] text-[var(--ink)]">
              {founder.name}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
        >
          <SectionHeader
            eyebrow="The founder"
            title="Building live infrastructure for Butwal"
          />
          <blockquote className="mt-6 max-w-xl text-base leading-6 text-[var(--body)]">
            &ldquo;{founder.quote}&rdquo;
          </blockquote>
          <p className="mt-4 max-w-lg text-sm leading-5 text-[var(--body)]">
            {founder.bio}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {founder.facts.map((fact) => (
              <div key={fact.label} className="feature-card !p-4">
                <p className="text-xl font-semibold tracking-[-0.4px] text-[var(--ink)]">
                  {fact.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-[var(--mute)]">
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
