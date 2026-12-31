"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { companyInfo } from "@/utils/company-info";
import { VideoPlayer } from "@/components/ui/VideoPlayer";

const videos = [
  {
    id: "TPcNlOb4O4s",
    title: "Amadhyam, Yaad",
    kind: "Live session",
    image: "/assets/events/amadhyam-yaad.jpg",
  },
  {
    id: "dhtHzQgGxiQ",
    title: "Rewind Fest 2025",
    kind: "Festival",
    image: "/assets/events/rewind-fest-2025-stage.jpg",
  },
  {
    id: "nrd1eRoCSaI",
    title: "MC Flo at The Concept",
    kind: "Club night",
    image: "/assets/events/mc-flo-the-concept.jpg",
  },
  {
    id: "RbUIHYt1zcE",
    title: "Linkin Park tribute",
    kind: "Club night",
    image: "/assets/events/linkin-park-tribute.jpg",
  },
];

export function Watch() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(false);
  const video = videos[index];

  return (
    <section id="watch" className="relative scroll-mt-28 pb-28 sm:pb-40">
      <div
        aria-hidden
        className="glow top-0 -right-[420px] [--glow:var(--brand-green)] opacity-60"
      />
      <div className="shell relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="display display-lg">Front row, any time</h2>
          <a
            href={companyInfo.youtubeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill"
          >
            Our YouTube
          </a>
        </div>
        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-[1fr_360px]">
          <VideoPlayer
            key={video.id}
            videoId={video.id}
            title={video.title}
            image={video.image}
            imageAlt=""
            autoPlay={picked}
          />
          <ul className="flex flex-col justify-between gap-2">
            {videos.map((v, i) => (
              <li key={v.id} className="flex-1">
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => {
                    setIndex(i);
                    setPicked(true);
                  }}
                  className={cn(
                    "focus-ring flex h-full w-full cursor-pointer items-center gap-4 p-2.5 text-left transition-colors",
                    i === index ? "bg-white/15" : "hover:bg-white/[0.07]",
                  )}
                >
                  <span className="relative aspect-video w-32 shrink-0 overflow-hidden">
                    <Image
                      src={v.image}
                      alt=""
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                  </span>
                  <span>
                    <span className="block text-base leading-6 font-semibold">
                      {v.title}
                    </span>
                    <span className="block text-sm text-[var(--body)]">
                      {i === index && picked ? "Now playing" : v.kind}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
