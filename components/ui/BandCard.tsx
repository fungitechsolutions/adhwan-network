"use client";

// ─────────────────────────────────────────────────────────────────────────────
// BandCard.tsx  — redesigned as a horizontal list row
// ─────────────────────────────────────────────────────────────────────────────
//
// Layout (left → right):
//   [index]  [thumbnail]  [name + tags]  [genre / bio]
//
// On mobile the thumbnail + bio are hidden; only index, name, and genre show.
// The row grows to show bio text on hover (desktop).
//
// Props extended: `index` (number) added so the parent can pass a 1-based
// counter. The Band type is unchanged.
//
// ─────────────────────────────────────────────────────────────────────────────

import Image from "next/image";
import { cn } from "@/lib/utils";
import { ibmPlexMono, instrumentSerif, bebas } from "@/font";
import type { Band } from "@/types";

interface BandCardProps {
  band: Band;
  index: number;
  className?: string;
}

export function BandCard({ band, index, className }: BandCardProps) {
  const paddedIndex = String(index).padStart(2, "0");

  return (
    <article
      className={cn(
        "group relative flex items-center gap-5 sm:gap-8",
        "border-b px-0 py-5 sm:py-6",
        "transition-colors duration-200",
        className,
      )}
      style={{
        borderColor: "var(--border)",
        // Subtle hover tint
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.background =
          "var(--background-alt)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.background = "transparent")
      }
    >
      {/* ── Index number ── */}
      <span
        className={`${ibmPlexMono.className} shrink-0 text-[11px] tracking-[0.15em] w-6 text-right`}
        style={{ color: "var(--foreground-muted)" }}
        aria-hidden="true"
      >
        {paddedIndex}
      </span>

      {/* ── Thumbnail ── */}
      <div
        className="relative shrink-0 hidden sm:block overflow-hidden"
        style={{
          width: "52px",
          height: "52px",
          border: "1px solid var(--border)",
          background: band.darkThumbBg
            ? "var(--foreground)"
            : "var(--background-alt)",
          padding: "6px",
        }}
      >
        <Image
          src={band.imageSrc}
          alt={band.name}
          fill
          className="object-contain p-1.5 grayscale-[30%] transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
          sizes="52px"
        />
      </div>

      {/* ── Name + tags ── */}
      <div className="flex-1 min-w-0">
        <h3
          className={`${bebas.className} text-[1.6rem] sm:text-[1.85rem] leading-none tracking-wide`}
          style={{ color: "var(--foreground)" }}
        >
          {band.name}
        </h3>

        {/* Tags */}
        {band.tags?.length ? (
          <ul className="flex flex-wrap gap-1.5 mt-2">
            {band.tags.map((t) => (
              <li
                key={t}
                className={`${ibmPlexMono.className} text-[9px] tracking-[0.2em] uppercase px-2 py-0.5`}
                style={{
                  border: "1px solid var(--border)",
                  color: "var(--foreground-muted)",
                  background: "var(--background-alt)",
                }}
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* ── Bio — hidden on mobile, shown on md+ ── */}
      <div className="hidden lg:block w-64 shrink-0">
        <p
          className={`${instrumentSerif.className} text-[13px] leading-[1.7] line-clamp-2`}
          style={{ color: "var(--foreground-muted)" }}
        >
          {band.bio}
        </p>
      </div>

      {/* ── Accent bar — appears on hover, on-sale style ── */}
      <div
        className="absolute left-0 top-0 bottom-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: "var(--accent-hex)" }}
        aria-hidden="true"
      />
    </article>
  );
}
