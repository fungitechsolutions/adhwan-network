"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { nextShow, youtubeUrl } from "@/constants/events";
import { companyInfo } from "@/utils/company-info";

export function NextShow() {
  const art = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: art,
    offset: ["start 95%", "center center"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(22% 30% 22% 30%)", "inset(0% 0% 0% 0%)"],
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const details = [nextShow.date, nextShow.venue].filter(Boolean).join(", ");

  return (
    <section id="next" className="relative scroll-mt-20 pb-28 sm:pb-40">
      <div ref={art} className="mx-auto max-w-[1760px]">
        <motion.div
          style={{ clipPath }}
          className="relative aspect-video max-h-[86svh] w-full overflow-hidden motion-reduce:[clip-path:none]!"
        >
          <motion.div
            style={{ scale }}
            className="absolute inset-0 motion-reduce:transform-none!"
          >
            <Image
              src={nextShow.image}
              alt={nextShow.imageAlt}
              fill
              sizes="(min-width: 1760px) 1760px, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </motion.div>
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black to-transparent"
          />
        </motion.div>
      </div>

      <div className="shell relative z-10 mt-8 grid gap-8 sm:mt-4 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="text-lg font-semibold text-[var(--brand-green)]">
            Coming next
          </p>
          <h2 className="display mt-2 text-[clamp(3.25rem,9vw,8rem)]">
            {nextShow.title}
          </h2>
          <svg
            aria-hidden
            viewBox="0 0 640 60"
            fill="none"
            className="mt-4 w-full max-w-[640px]"
          >
            <motion.path
              d="M0 34H210l14-12 12 12h18l12 14 20-44 20 52 14-22h22l12-9 12 9h274"
              stroke="var(--brand-green)"
              strokeWidth="3"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
          </svg>
        </div>
        <div>
          <p className="max-w-md text-lg leading-8">
            {details ||
              "Our next festival is on its way. The date, venue and line-up are still to be announced, and Instagram will hear first."}
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a
              href={nextShow.ticketUrl ?? companyInfo.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-solid"
            >
              {nextShow.ticketUrl ? "Get tickets" : "Follow for dates"}
            </a>
            <a
              href={youtubeUrl(nextShow.videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill border-white/50"
            >
              Watch the teaser
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
