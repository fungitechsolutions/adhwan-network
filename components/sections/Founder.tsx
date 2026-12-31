"use client";

import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import { CrewPass } from "@/components/ui/CrewPass";

const NAME = ["Ashok", "Thapa"];

export function Founder() {
  return (
    <section
      id="founder"
      className="relative scroll-mt-20 pt-24 pb-28 sm:pt-32 sm:pb-40"
    >
      <div aria-hidden className="glow top-[10%] -right-[380px]" />
      <div className="shell relative z-10 grid md:grid-cols-[1fr_minmax(0,min(44%,560px))] md:gap-x-16">
        <CrewPass
          src="/assets/ashok-thapa.jpeg"
          alt="Ashok Thapa in sunglasses and a checked jacket on a street"
          sizes="(min-width: 768px) 370px, 90vw"
          className="pt-28 md:col-start-2 md:row-start-1"
        />

        <h2 className="display pointer-events-none relative z-10 -mt-[0.62em] text-[clamp(4rem,17.6vw,15.5rem)] leading-none whitespace-nowrap md:col-span-2 md:row-start-2">
          <span className="sr-only">{NAME.join(" ")}</span>
          <motion.span
            aria-hidden
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ staggerChildren: 0.045 }}
            className="flex gap-[0.2em] overflow-hidden pt-[0.06em]"
          >
            {NAME.map((word) => (
              <motion.span key={word} className="flex">
                {[...word].map((letter, i) => (
                  <motion.span
                    key={i}
                    variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
                    transition={{ duration: 0.9, ease: easeOutExpo }}
                    className="block motion-reduce:transform-none!"
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.span>
            ))}
          </motion.span>
        </h2>

        <div className="mt-8 md:row-start-1 md:mt-0 md:self-center md:pb-24">
          <p className="display text-[clamp(1.75rem,3.2vw,2.75rem)] text-[var(--brand-green)]">
            Founder and director
          </p>
          <p className="mt-6 max-w-lg text-lg leading-8">
            Ashok has spent over a decade running events, from college gigs to
            outdoor festivals, and started Adhwan Network so that western Nepal
            would get shows of its own instead of waiting on Kathmandu.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-8">
            That includes coordinating the Butwal leg of Chill Music Fest, which
            came through on Christmas Eve 2024 between dates in Jhapa and
            Kathmandu.
          </p>
          <a href="#contact" className="btn-pill mt-8">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
