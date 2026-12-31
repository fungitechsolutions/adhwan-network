"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FastForwardIcon, RewindIcon } from "@phosphor-icons/react";
import { events } from "@/constants/events";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Cassette } from "@/components/ui/Cassette";
import { RollingYear } from "@/components/ui/RollingYear";

const shows = events.filter((e) => e.featured);
const last = shows.length - 1;

/** Pinned while you scroll: the tape winds back from the newest show. */
export function Rewind() {
  const section = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const wind = useSpring(scrollYProgress, { stiffness: 70, damping: 22 });
  const tilt = useTransform(wind, [0, 1], [-7, 5]);

  useMotionValueEvent(scrollYProgress, "change", (p) =>
    setIndex(Math.round(p * last)),
  );

  function go(step: 1 | -1) {
    const el = section.current;
    if (!el) return;
    const next = Math.min(last, Math.max(0, index + step));
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (next / last) * travel });
  }

  const show = shows[index];

  return (
    <section
      ref={section}
      id="work"
      aria-labelledby="rewind-title"
      className="relative"
      style={{ height: `${100 + last * 70}svh` }}
    >
      <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-20">
        <div className="absolute inset-0">
          {shows.map((e, i) => (
            <Image
              key={e.id}
              src={e.image}
              alt=""
              fill
              sizes="100vw"
              className={cn(
                "object-cover transition-[opacity,scale] duration-1000 motion-reduce:scale-100",
                i === index ? "scale-100 opacity-30" : "scale-110 opacity-0",
              )}
            />
          ))}
        </div>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.75),rgba(0,0,0,0.2)),linear-gradient(0deg,#000,transparent_30%,transparent_70%,#000)]"
        />

        <div className="shell relative z-10 grid min-h-0 flex-1 content-center items-center gap-x-14 gap-y-7 pb-6 sm:grid-cols-[1fr_1.15fr]">
          <motion.div
            style={{ rotate: tilt }}
            className="mx-auto w-[min(100%,58svh)] motion-reduce:transform-none! sm:order-2 sm:w-[min(100%,100svh)]"
          >
            <Cassette progress={wind}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={show.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.2 }}
                  aria-hidden
                  className="display text-[6.4cqw] leading-none"
                >
                  {show.title}
                </motion.p>
              </AnimatePresence>
            </Cassette>
          </motion.div>

          <div>
            <h2 id="rewind-title" className="display display-md [@media(max-height:480px)]:sr-only">
              Press rewind
            </h2>
            <div className="mt-3 text-[clamp(4rem,min(13vw,24svh),12rem)] text-[var(--brand-green)] sm:mt-5">
              <RollingYear year={show.year} />
            </div>
            <motion.div
              key={show.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOutExpo }}
              className="mt-3 sm:mt-5"
            >
              <h3 className="display text-2xl sm:text-4xl">{show.title}</h3>
              <p className="mt-2 text-base leading-6">
                {show.day ? `${show.day}, ` : ""}
                {show.venue}
              </p>
            </motion.div>
            <div className="mt-5 flex items-center gap-3 sm:mt-8">
              <TapeButton
                label="Rewind to an older show"
                disabled={index === last}
                onClick={() => go(1)}
              >
                <RewindIcon size={22} weight="fill" />
              </TapeButton>
              <TapeButton
                label="Newer show"
                disabled={index === 0}
                onClick={() => go(-1)}
              >
                <FastForwardIcon size={22} weight="fill" />
              </TapeButton>
              <Link
                href={`/events/${show.id}`}
                aria-label={`See ${show.title}`}
                className="btn-pill ml-1 px-6 whitespace-nowrap"
              >
                See the show
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TapeButton({
  label,
  children,
  ...props
}: { label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      className="btn-fill focus-ring flex size-12 shrink-0 items-center justify-center rounded-full border border-white/70 bg-black/40 disabled:pointer-events-none disabled:opacity-35"
      {...props}
    >
      {children}
    </button>
  );
}
