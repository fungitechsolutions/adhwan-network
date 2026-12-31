"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon } from "@phosphor-icons/react";

/** Still with a play button. YouTube loads only once the visitor asks for it. */
export function VideoPlayer({
  videoId,
  title,
  image,
  imageAlt,
  autoPlay = false,
  preload = false,
}: {
  videoId: string;
  title: string;
  image: string;
  imageAlt: string;
  /** Start at once, for when the visitor has just picked this video. */
  autoPlay?: boolean;
  preload?: boolean;
}) {
  const [playing, setPlaying] = useState(autoPlay);

  return (
    <div className="relative aspect-video w-full self-start overflow-hidden bg-[var(--canvas-elevated)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={`${title} video`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play the ${title} video`}
          className="focus-ring group absolute inset-0 cursor-pointer focus-visible:-outline-offset-4"
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload={preload}
            sizes="(min-width: 1344px) 1280px, 100vw"
            className="object-cover transition duration-700 group-hover:scale-[1.02]"
          />
          <span className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-black/60 text-white transition-colors group-hover:border-[var(--brand-green)] group-hover:bg-[var(--brand-green)] group-hover:text-black sm:size-24">
            <PlayIcon size={34} weight="fill" aria-hidden />
          </span>
        </button>
      )}
    </div>
  );
}
