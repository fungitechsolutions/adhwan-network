"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { companyInfo } from "@/utils/company-info";
import { easeOutExpo } from "@/lib/motion";
import { Ripple } from "@/components/ui/ripple";
import { MorphingText } from "@/components/ui/morphing-text";
import Text3DFlip from "@/components/ui/text-3d-flip";

const MORPH_LINES = [
  "Butwal",
  "Western Nepal",
  "Live production",
  "Nights that linger",
  "Adhwan Network",
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }

    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - t, 4))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function AboutUs() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-x-clip bg-[var(--canvas)] py-20 sm:py-28"
    >
      {/* Clip ripple only — not the section content */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <Ripple
          mainCircleSize={160}
          mainCircleOpacity={0.14}
          numCircles={6}
          className="mask-[linear-gradient(to_bottom,white_30%,transparent_80%)] [--foreground:var(--ink)]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
          className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]"
        >
          About us
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.06, ease: easeOutExpo }}
          className="mt-6 overflow-visible sm:mt-8"
        >
          <MorphingText
            texts={MORPH_LINES}
            className="mx-0 h-[4.5rem] max-w-none overflow-visible text-left text-[clamp(1.75rem,7vw,3.75rem)] font-semibold tracking-[-1.6px] text-[var(--ink)] sm:h-20 md:h-24 lg:text-[clamp(2.5rem,5vw,4rem)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.12, ease: easeOutExpo }}
          className="mt-6 overflow-visible sm:mt-8"
        >
          {/* Plain headline on small screens — 3D flip clips / boxes badly when wrapping */}
          <h2 className="max-w-3xl text-[clamp(1.25rem,5.5vw,1.75rem)] font-semibold leading-snug tracking-[-0.8px] text-[var(--ink)] sm:hidden">
            Designing the future of live experiences in western Nepal
          </h2>
          <div className="perspective-[800px] hidden max-w-3xl sm:block">
            <Text3DFlip
              as="h2"
              rotateDirection="top"
              staggerDuration={0.03}
              className="cursor-default text-[clamp(1.35rem,3vw,1.75rem)] font-semibold leading-[1.35] tracking-[-0.8px] text-[var(--ink)]"
              textClassName="bg-[var(--canvas)] text-[var(--ink)]"
              flipTextClassName="bg-[var(--canvas)] text-[var(--ink)]"
            >
              Designing the future of live experiences in western Nepal
            </Text3DFlip>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.18, ease: easeOutExpo }}
          className="mt-5 max-w-xl text-base leading-6 text-[var(--body)] sm:mt-6"
        >
          Founded {companyInfo.foundedYear} in Butwal — a youth-driven
          production network for strategy, stages, and nights that linger.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.24, ease: easeOutExpo }}
          className="mt-10 border-t border-[var(--hairline)] pt-8 sm:mt-12"
        >
          <p className="text-[clamp(2.5rem,6vw,3.75rem)] font-semibold leading-none tracking-[-2px] text-[var(--ink)]">
            <CountUp to={5100} suffix="+" />
          </p>
          <p className="mt-2 pb-1 text-sm text-[var(--body)]">
            attendees across our festivals
          </p>
        </motion.div>
      </div>
    </section>
  );
}
