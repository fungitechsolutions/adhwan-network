"use client";

import Image from "next/image";

const IMAGES = [
  {
    id: "g1",
    src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1400&q=80",
    alt: "Crowd at an outdoor festival",
    title: "Festival nights",
    tall: false,
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1400&q=80",
    alt: "Performer on stage with dramatic backlight",
    title: "Stage craft",
    tall: true,
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1400&q=80",
    alt: "Dense crowd with hands raised",
    title: "In the crowd",
    tall: false,
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1400&q=80",
    alt: "Stage rigging and lights",
    title: "Rig & lights",
    tall: true,
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1400&q=80",
    alt: "Guitar player in silhouette",
    title: "Silhouette sets",
    tall: false,
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=1400&q=80",
    alt: "Packed arena concert",
    title: "Packed rooms",
    tall: false,
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1400&q=80",
    alt: "Concert crowd under purple lights",
    title: "Night heat",
    tall: true,
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1400&q=80",
    alt: "Festival stage from afar",
    title: "Wide open",
    tall: false,
  },
];

export function ImageGallery() {
  return (
    <div
      id="top"
      className="relative min-h-dvh w-full bg-[var(--canvas)] px-4 pt-28 pb-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto mb-12 max-w-[1200px]">
        <p className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]">
          Gallery
        </p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-semibold leading-none tracking-[-2.4px] text-[var(--ink)]">
          Moments from the floor.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-6 text-[var(--body)]">
          Crowds, stages, and the nights that built Adhwan Network.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {IMAGES.map((img) => (
          <figure
            key={img.id}
            className={`group relative overflow-hidden rounded-xl border border-[var(--hairline)] bg-[var(--canvas-elevated)] ${
              img.tall
                ? "aspect-[3/4] sm:row-span-2 sm:aspect-auto sm:min-h-[420px]"
                : "aspect-[4/3]"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            <div
              className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-75"
              style={{
                background:
                  "linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 55%)",
              }}
              aria-hidden
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
              <span className="text-base font-semibold tracking-[-0.28px] text-[var(--ink)]">
                {img.title}
              </span>
              <span className="translate-y-2 font-mono text-[10px] uppercase tracking-wide text-[var(--link)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                Explore
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
