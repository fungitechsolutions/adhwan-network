"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Draw the stage",
    text: "The set for Bartika Eam Rai's concert was modelled in 3D first, from the LED wall down to the drum riser.",
    image: "/assets/events/bimbaakash-riser.jpg",
    alt: "3D model of a red drum kit in front of an LED wall",
    tone: "bg-[#0b2f4d]",
  },
  {
    title: "Go to the colleges",
    text: "Before Chill Music Fest we took it to campuses, Manimukunda College among them, and told students about it in person.",
    image: "/assets/events/chill-fest-manimukunda.jpg",
    alt: "Students lined up along a college wall during the Chill Music Fest visit",
    tone: "bg-[#2b3f14]",
  },
  {
    title: "Take it to the street",
    text: "Rewind Fest's promo was filmed in the middle of town, in daylight, with Butwal behind it.",
    image: "/assets/events/rewind-fest-street-promo.jpg",
    alt: "Five people standing on a Butwal street for a Rewind Fest promo",
    tone: "bg-[#0b2f4d]",
  },
  {
    title: "Lights up",
    text: "Then the gates open. This is Rewind Fest in June 2025, seen from the end of the runway.",
    image: "/assets/events/rewind-fest-2025-stage.jpg",
    alt: "Rewind Fest stage under gold lights, seen down the runway",
    tone: "bg-[#4a2f04]",
  },
];

/** Cards that stack on top of each other as you scroll. */
export function HowItsMade() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start start", "end end"],
  });

  return (
    <section id="how" className="relative scroll-mt-20 pt-28 pb-28 sm:pt-40 sm:pb-40">
      <div className="shell relative z-10">
        <h2 className="display display-lg max-w-[12ch]">
          How a show gets made
        </h2>
        <ol ref={list} className="mt-12 sm:mt-16">
          {steps.map((step, i) => (
            <Card key={step.title} step={step} index={i} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Card({
  step,
  index,
  progress,
}: {
  step: (typeof steps)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const behind = steps.length - 1 - index;
  const scale = useTransform(
    progress,
    [index / steps.length, 1],
    [1, 1 - behind * 0.04],
  );
  return (
    <li
      className="mb-6 [@media(min-height:600px)]:sticky"
      style={{ top: `${96 + index * 16}px` }}
    >
      <motion.div
        style={{ scale }}
        className={cn(
          "grid origin-top overflow-hidden motion-reduce:transform-none! md:h-[min(560px,72svh)] md:grid-cols-[1fr_1.25fr]",
          step.tone,
        )}
      >
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-10">
          <h3 className="display text-[clamp(2.4rem,5vw,4.5rem)]">
            {step.title}
          </h3>
          <p className="max-w-md text-[17px] leading-7">{step.text}</p>
        </div>
        <div className="relative h-64 sm:h-80 md:h-full">
          <Image
            src={step.image}
            alt={step.alt}
            fill
            sizes="(min-width: 1344px) 712px, (min-width: 768px) 56vw, 100vw"
            className="object-cover"
          />
        </div>
      </motion.div>
    </li>
  );
}
