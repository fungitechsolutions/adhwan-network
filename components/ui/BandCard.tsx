"use client";

// REFACTOR NOTES:
// - Thumbnail now visible on all screen sizes (was hidden sm:block → always shown)
// - intro[] field added — revealed via a side drawer on click
// - Drawer slides in from the right using framer-motion AnimatePresence
// - Drawer closes on backdrop click, Escape key, or its own close button
// - darkThumbBg flag drives thumbnail background (unchanged logic)
// - Accent bar on hover unchanged
// - All colours from site-theme tokens

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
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
  const [open, setOpen] = useState(false);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  // Prevent body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      {/* ── Row ── */}
      <article
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Enter" && setOpen(true)}
        className={cn(
          "group relative flex cursor-pointer items-center gap-4 sm:gap-6",
          "border-b px-0 py-4 sm:py-5",
          "transition-colors duration-200 outline-none",
          "focus-visible:ring-1 focus-visible:ring-[var(--accent-hex)]",
          className,
        )}
        style={{ borderColor: "var(--border)" }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLElement).style.background =
            "var(--background-alt)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLElement).style.background = "transparent")
        }
      >
        {/* Index */}
        <span
          className={`${ibmPlexMono.className} w-6 shrink-0 text-right text-[11px] tracking-[0.15em]`}
          style={{ color: "var(--foreground-muted)" }}
          aria-hidden="true"
        >
          {paddedIndex}
        </span>

        {/* Thumbnail — always visible now */}
        <div
          className="relative shrink-0 overflow-hidden"
          style={{
            width: 44,
            height: 44,
            border: "1px solid var(--border)",
            background: band.darkThumbBg
              ? "var(--foreground)"
              : "var(--background-alt)",
            padding: 5,
          }}
        >
          <Image
            src={band.imageSrc}
            alt={band.name}
            fill
            className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
            sizes="44px"
          />
        </div>

        {/* Name + tags */}
        <div className="min-w-0 flex-1">
          <h3
            className={`${bebas.className} text-[1.55rem] leading-none tracking-wide sm:text-[1.85rem]`}
            style={{ color: "var(--foreground)" }}
          >
            {band.name}
          </h3>
          {band.tags?.length ? (
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {band.tags.map((t) => (
                <li
                  key={t}
                  className={`${ibmPlexMono.className} px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase`}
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

        {/* Bio — visible on lg+ */}
        <div className="hidden w-64 shrink-0 lg:block">
          <p
            className={`${instrumentSerif.className} line-clamp-2 text-[13px] leading-[1.7]`}
            style={{ color: "var(--foreground-muted)" }}
          >
            {band.bio}
          </p>
        </div>

        {/* Read more cue */}
        <div className="ml-auto shrink-0 flex items-center gap-2 pr-1">
          <span
            className={`${ibmPlexMono.className} hidden text-[9px] tracking-[0.22em] uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block`}
            style={{ color: "var(--accent-hex)" }}
          >
            Read
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            <path
              d="M5 2L10 7L5 12"
              stroke="var(--accent-hex)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Accent bar */}
        <div
          className="absolute bottom-0 left-0 top-0 w-0.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ background: "var(--accent-hex)" }}
          aria-hidden="true"
        />
      </article>

      {/* ── Drawer ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40"
              style={{
                background:
                  "color-mix(in srgb, var(--foreground) 40%, transparent)",
              }}
              onClick={close}
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.aside
              key="drawer"
              role="dialog"
              aria-modal="true"
              aria-label={`${band.name} — artist info`}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 36,
                mass: 0.85,
              }}
              className="fixed bottom-0 right-0 top-0 z-50 flex flex-col overflow-y-auto"
              style={{
                width: "min(480px, 100vw)",
                background: "var(--background)",
                borderLeft: "1px solid var(--border)",
              }}
            >
              {/* Drawer header */}
              <div
                className="flex shrink-0 items-start justify-between gap-4 border-b p-6 sm:p-8"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-4">
                  {/* Logo — larger in drawer */}
                  <div
                    className="relative shrink-0 overflow-hidden"
                    style={{
                      width: 64,
                      height: 64,
                      border: "1px solid var(--border)",
                      background: band.darkThumbBg
                        ? "var(--foreground)"
                        : "var(--background-alt)",
                      padding: 6,
                    }}
                  >
                    <Image
                      src={band.imageSrc}
                      alt={band.name}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  </div>

                  <div>
                    <h2
                      className={`${bebas.className} text-4xl leading-none tracking-wide`}
                      style={{ color: "var(--foreground)" }}
                    >
                      {band.name}
                    </h2>
                    {band.tags?.length ? (
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {band.tags.map((t) => (
                          <li
                            key={t}
                            className={`${ibmPlexMono.className} px-2 py-0.5 text-[9px] tracking-[0.2em] uppercase`}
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
                </div>

                {/* Close */}
                <button
                  onClick={close}
                  aria-label="Close panel"
                  className="mt-1 shrink-0 flex h-8 w-8 items-center justify-center border transition-colors"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--foreground-muted)",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.background =
                      "var(--background-alt)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.background =
                      "transparent")
                  }
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M1 1l10 10M11 1L1 11"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Drawer body */}
              <div className="flex-1 space-y-5 p-6 sm:p-8">
                {band.intro.map((para, i) => (
                  <p
                    key={i}
                    className={`${instrumentSerif.className} text-[15px] leading-[1.8] sm:text-[16px]`}
                    style={{ color: "var(--foreground-muted)" }}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Drawer footer */}
              <div
                className="shrink-0 border-t p-6 sm:p-8"
                style={{ borderColor: "var(--border)" }}
              >
                <p
                  className={`${ibmPlexMono.className} text-[9px] tracking-[0.26em] uppercase`}
                  style={{
                    borderLeft: "2px solid var(--accent-hex)",
                    paddingLeft: 10,
                    color: "var(--accent-hex)",
                  }}
                >
                  Performing Live
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
