"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { events } from "@/constants/events";
import { cn } from "@/lib/utils";

export function EventLog() {
  const [active, setActive] = useState<string | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 220, damping: 26 });
  const y = useSpring(pointerY, { stiffness: 220, damping: 26 });

  function follow(e: React.PointerEvent) {
    pointerX.set(e.clientX);
    pointerY.set(e.clientY);
    if (active === null) {
      x.jump(e.clientX);
      y.jump(e.clientY);
    }
  }

  return (
    <section id="events" className="relative scroll-mt-28 pb-28 sm:pb-40">
      <div
        aria-hidden
        className="glow top-1/4 -left-[520px] [--glow:var(--brand-green)] opacity-60"
      />

      <div className="shell relative z-10">
        <h2 className="display display-lg">On the record</h2>

        <ol
          onPointerMove={follow}
          onPointerLeave={() => setActive(null)}
          className="group/log mt-12 border-t border-white/25 sm:mt-16"
        >
          {events.map((e) => (
            <li
              key={e.id}
              onPointerEnter={(ev) =>
                ev.pointerType === "mouse" && setActive(e.id)
              }
              className="border-b border-white/25 transition-opacity duration-300 lg:group-hover/log:opacity-45 lg:hover:opacity-100!"
            >
              <Link
                href={`/events/${e.id}`}
                className="focus-ring group grid gap-x-8 gap-y-3 py-7 sm:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_1fr_17rem_2rem] lg:items-center"
              >
                <div>
                  <p className="display text-3xl text-[var(--brand-green)] sm:text-4xl">
                    {e.day ? `${e.day} ` : ""}
                    {e.day ? (
                      <span className="text-[var(--ink)]">{e.year}</span>
                    ) : (
                      e.year
                    )}
                  </p>
                  {e.nepaliDate ? (
                    <p className="mt-1 text-sm text-[var(--body)]">
                      {e.nepaliDate} B.S.
                    </p>
                  ) : null}
                </div>

                <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:group-hover:translate-x-4">
                  <h3 className="display text-2xl sm:text-4xl">{e.title}</h3>
                  {e.lineup.length ? (
                    <p className="mt-2 text-base leading-6">
                      {e.lineup.join(", ")}
                    </p>
                  ) : null}
                  {e.partners ? (
                    <p className="mt-1 text-sm text-[var(--body)]">
                      {e.partners}
                    </p>
                  ) : null}
                </div>

                <div className="text-base leading-6 sm:col-start-2 lg:col-start-auto">
                  <p>{e.venue}</p>
                  <p className="text-sm text-[var(--body)]">{e.kind}</p>
                </div>

                <ArrowRightIcon
                  size={26}
                  aria-hidden
                  className="text-[var(--brand-green)] transition-transform group-hover:translate-x-1 sm:col-start-2 lg:col-start-auto"
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block"
      >
        <div
          className={cn(
            "relative aspect-video w-[340px] -translate-x-1/2 -translate-y-[132%] overflow-hidden transition-[opacity,scale] duration-300",
            active ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        >
          {events.map((e) => (
            <Image
              key={e.id}
              src={e.image}
              alt=""
              fill
              sizes="340px"
              className={cn(
                "object-cover transition-opacity duration-300",
                active === e.id ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
