"use client";

import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

const practices = [
  {
    title: "Live production",
    body: "Full-stack show delivery — sound, lights, staging, and run-of-show.",
  },
  {
    title: "Festival curation",
    body: "Lineups and programming that feel local and still hit hard.",
  },
  {
    title: "Artist booking",
    body: "From regional acts to marquee names — booked clean, treated well.",
  },
  {
    title: "Sponsorship",
    body: "Brand partnerships that sit inside the night, not on top of it.",
  },
  {
    title: "Ticketing partners",
    body: "Smooth access paths so the crowd’s night starts before the first song.",
  },
  {
    title: "Cultural programming",
    body: "Community-first nights that give western Nepal a reason to gather.",
  },
] as const;

export function WhatWeDo() {
  return (
    <section
      id="practices"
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
            eyebrow="What we do"
            title="Six practices, one production engine"
            description="Strategy, booking, and engineering under one roof — so every decision reinforces the last."
          />
        </motion.div>

        <Spotlight className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: 0.05 * i,
                ease: easeOutExpo,
              }}
            >
              <SpotLightItem className="h-full">
                <div className="relative z-10 h-full rounded-[11px] bg-[linear-gradient(180deg,var(--canvas-elevated)_0%,var(--canvas-soft)_100%)] p-6 sm:p-7">
                  <p className="font-mono text-xs font-medium text-[var(--mute)]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-7 tracking-[-0.4px] text-[var(--ink)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-5 text-[var(--body)]">
                    {p.body}
                  </p>
                </div>
              </SpotLightItem>
            </motion.div>
          ))}
        </Spotlight>
      </div>
    </section>
  );
}
