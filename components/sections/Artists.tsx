"use client";

import Link from "next/link";
import { useRef } from "react";
import { artists } from "@/constants/events";

/** The line-up in the dark. A follow spot sweeps it, or follows the pointer. */
export function Artists() {
  const list = useRef<HTMLUListElement>(null);

  function aim(e: React.PointerEvent) {
    const el = list.current;
    if (!el || e.pointerType !== "mouse") return;
    const box = el.getBoundingClientRect();
    el.style.animation = "none";
    el.style.setProperty("--spot-x", `${e.clientX - box.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - box.top}px`);
  }

  function release() {
    const el = list.current;
    if (!el) return;
    el.style.animation = "";
    el.style.removeProperty("--spot-x");
    el.style.removeProperty("--spot-y");
  }

  return (
    <section
      id="artists"
      onPointerMove={aim}
      onPointerLeave={release}
      className="relative scroll-mt-20 border-y border-white/20 py-24 sm:py-36"
    >
      <div className="shell relative z-10">
        <h2 className="text-center text-lg font-semibold">
          Who has played for us
        </h2>
        <ul
          ref={list}
          className="follow-spot mt-8 flex flex-wrap justify-center gap-x-[0.45em] text-center text-[clamp(2.4rem,7vw,6.6rem)]"
        >
          {artists.map((a) => (
            <li key={a.name} className="display leading-[1.12]">
              <Link
                href={`/events/${a.eventId}`}
                className="focus-ring transition-colors hover:text-[var(--brand-green)]"
              >
                {a.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
