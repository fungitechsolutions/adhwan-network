"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { easeOutExpo } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HexagonPattern } from "@/components/ui/hexagon-pattern";

const STEPS = [
  {
    n: "01",
    title: "Listen",
    body: "Understand your crowd, artists, and goals before anything else.",
    hexagons: [
      [1, 1],
      [2, 2],
      [3, 1],
      [4, 3],
      [0, 2],
    ] as Array<[number, number]>,
  },
  {
    n: "02",
    title: "Shape",
    body: "Define clear objectives, strategy, and show direction.",
    hexagons: [
      [2, 1],
      [3, 2],
      [1, 3],
      [4, 2],
      [5, 1],
    ] as Array<[number, number]>,
  },
  {
    n: "03",
    title: "Scout",
    body: "Explore the market, partners, and opportunities that fit.",
    hexagons: [
      [0, 1],
      [2, 3],
      [3, 0],
      [4, 4],
      [1, 2],
    ] as Array<[number, number]>,
  },
  {
    n: "04",
    title: "Deliver",
    body: "Build the stage, sound, and night that lasts.",
    hexagons: [
      [1, 0],
      [3, 3],
      [2, 1],
      [5, 2],
      [4, 1],
    ] as Array<[number, number]>,
  },
] as const;

export function WorkProcess() {
  return (
    <section
      id="process"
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
            eyebrow="How we work"
            title="A clear process from brief to encore"
          />
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.article
              key={step.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: 0.05 * i,
                ease: easeOutExpo,
              }}
              className="feature-card relative overflow-hidden"
            >
              <HexagonPattern
                hexagons={[...step.hexagons]}
                radius={28}
                gap={4}
                className={cn(
                  "pointer-events-none absolute inset-0 fill-[var(--ink)]/10 stroke-[var(--ink)]/20",
                  "mask-[radial-gradient(180px_circle_at_80%_20%,white,transparent)]",
                  "skew-y-6",
                )}
              />
              <div className="relative z-[1]">
                <p className="font-mono text-xs font-medium text-[var(--mute)]">
                  {step.n}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-7 tracking-[-0.4px] text-[var(--ink)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-5 text-[var(--body)]">
                  {step.body}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
