"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { events } from "@/constants/events";
import { StageLights } from "@/components/ui/StageLights";

const ticker = events.map((e) => ({
  id: e.id,
  title: e.title,
  when: [e.day, e.year].filter(Boolean).join(" "),
}));

/**
 * Stock crowd photo by Desi Mendoza (CC0), until Adhwan sends one of its own:
 * https://commons.wikimedia.org/wiki/File:Concert(byDesiMendoza).JPG
 */
export function Hero() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  });
  const headline = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const photo = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section
      ref={section}
      id="top"
      className="relative flex min-h-[max(100svh,560px)] flex-col overflow-hidden"
    >
      <motion.div
        aria-hidden
        style={{ y: photo }}
        className="absolute inset-0 motion-reduce:transform-none!"
      >
        <Image
          src="/assets/hero-crowd.jpg"
          alt=""
          fill
          preload
          sizes="(max-aspect-ratio: 3/2) 150vh, 100vw"
          className="hero-photo object-cover object-[14%_100%] md:object-[50%_80%]"
        />
      </motion.div>
      {/* Keeps the headline readable and melts the photo into the page. */}
      <div aria-hidden className="hero-shade absolute inset-0" />
      <StageLights className="opacity-70" />

      <motion.div
        style={{ y: headline }}
        className="shell relative z-10 flex flex-1 items-center justify-center pt-28 pb-16 motion-reduce:transform-none!"
      >
        <h1 className="display text-center text-[clamp(3.4rem,min(16vw,19svh),13rem)] leading-[0.98] text-[var(--ink)]">
          {[
            { text: "We bring the", x: left },
            { text: "big stage", x: right },
            { text: "to Butwal", x: left },
          ].map((line, i) => (
            <motion.span
              key={line.text}
              style={{ x: line.x }}
              className="block motion-reduce:transform-none!"
            >
              <span className="block overflow-hidden pt-[0.06em]">
                <span
                  className="line-up block"
                  style={{ animationDelay: `${0.1 + i * 0.11}s` }}
                >
                  {line.text}{" "}
                </span>
              </span>
            </motion.span>
          ))}
        </h1>
      </motion.div>

      <div className="group relative z-20 overflow-hidden bg-black py-4">
        <div className="marquee-track flex w-max [animation-duration:45s] group-hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-baseline"
            >
              {ticker.map((item) => (
                <li
                  key={item.id}
                  className="display flex items-baseline gap-3 pr-12 text-2xl whitespace-nowrap sm:text-3xl"
                >
                  {item.title}
                  <span className="text-[var(--brand-green)]">{item.when}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
