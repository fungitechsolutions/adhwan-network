"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const divisions = [
  {
    title: "Festivals",
    line: "Rewind Fest, Chill Music Fest and next, Live for Life",
    image: "/assets/events/rewind-the-sequel-cassette.jpg",
    position: "object-[52%_50%]",
    href: "#work",
    cta: "See our work",
  },
  {
    title: "Concerts",
    line: "Touring artists, brought to western Nepal",
    image: "/assets/events/bimbaakash-riser.jpg",
    position: "object-[48%_50%]",
    href: "#artists",
    cta: "See the artists",
  },
  {
    title: "Club nights",
    line: "Rap, rock and tribute shows, up close",
    image: "/assets/events/mc-flo-the-concept.jpg",
    position: "object-[42%_50%]",
    href: "#events",
    cta: "See the dates",
  },
  {
    title: "Live sessions",
    line: "Songs and workshops, filmed for our channel",
    image: "/assets/events/amadhyam-yaad.jpg",
    position: "object-[52%_50%]",
    href: "#watch",
    cta: "Watch them",
  },
];

/** Panels side by side; the one you point at or tab to opens up. */
export function WhatWeDo() {
  const [open, setOpen] = useState(0);

  return (
    <section id="what-we-do" className="relative scroll-mt-28 pb-28 sm:pb-40">
      <div aria-hidden className="glow top-[18%] -left-[420px]" />
      <div className="shell relative z-10">
        <h2 className="display display-lg">Four kinds of night</h2>
        <ul className="mt-10 flex flex-col gap-3 sm:mt-14 lg:h-[min(640px,78svh)] lg:flex-row">
          {divisions.map((d, i) => (
            <li
              key={d.title}
              className={cn(
                "relative h-72 overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:h-80 lg:h-full lg:min-w-0 lg:basis-0",
                open === i ? "lg:grow-[3.4]" : "lg:grow",
              )}
            >
              <a
                href={d.href}
                onPointerEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                className="focus-ring group relative block h-full focus-visible:-outline-offset-4"
              >
                <Image
                  src={d.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className={cn(
                    "object-cover transition-[filter] duration-700",
                    d.position,
                    open !== i && "lg:grayscale",
                  )}
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent"
                />
                <span className="absolute inset-x-0 bottom-0 block p-6 lg:p-7">
                  <span className="display block text-4xl lg:text-[clamp(1.9rem,3vw,2.75rem)]">
                    {d.title}
                  </span>
                  <span
                    className={cn(
                      "mt-3 block transition-opacity duration-300 lg:h-[92px] lg:w-[400px]",
                      open === i ? "lg:opacity-100 lg:delay-200" : "lg:opacity-0",
                    )}
                  >
                    <span className="block text-base leading-6">{d.line}</span>
                    <span className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-[var(--brand-green)]">
                      {d.cta}
                      <ArrowRightIcon
                        size={18}
                        aria-hidden
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
