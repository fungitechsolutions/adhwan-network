"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { WaveLines } from "@/components/ui/WaveLines";

const STORY =
  "Adhwan means journey. In 2021 ours was a club floor in Butwal. By October 2026 it was BICC Ground at Dashain, with The Edge Band headlining.".split(
    " ",
  );

export function AboutUs() {
  const story = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: story,
    offset: ["start 85%", "end 45%"],
  });

  return (
    <section id="about" className="relative scroll-mt-20 pt-20 pb-28 sm:pt-28 sm:pb-40">
      <WaveLines className="bottom-0" />
      <div className="shell relative z-10">
        <h2
          ref={story}
          className="display text-[clamp(2.4rem,6.3vw,5.6rem)] leading-[1.08] [text-wrap:wrap]"
        >
          {STORY.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / STORY.length, (i + 1.5) / STORY.length]}
            >
              {word}
            </Word>
          ))}
        </h2>
        <Reveal className="mt-12 ml-auto max-w-xl sm:mt-16">
          <p className="text-lg leading-8">
            Adhwan Network is an event and entertainment company from Butwal,
            Nepal. We put on festivals, concerts and club nights, and film live
            sessions with local artists.
          </p>
          <a href="#events" className="btn-pill mt-8">
            See every event
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="motion-reduce:opacity-100!">
        {children}
      </motion.span>{" "}
    </>
  );
}
