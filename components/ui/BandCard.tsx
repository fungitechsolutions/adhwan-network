"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Band } from "@/types";

interface BandCardProps {
  band: Band;
  index: number;
  className?: string;
}

export function BandCard({ band, index, className }: BandCardProps) {
  const paddedIndex = String(index).padStart(2, "0");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <article
        role="button"
        tabIndex={0}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Enter" && setOpen(true)}
        className={cn(
          "group relative flex cursor-pointer items-center gap-4 sm:gap-6",
          "rounded-xl px-4 py-4 sm:px-5 sm:py-5",
          "outline-none transition-colors duration-200",
          "hover:bg-[var(--canvas)] focus-visible:ring-2 focus-visible:ring-[var(--link)]",
          className,
        )}
      >
        <span
          className="w-6 shrink-0 text-right font-mono text-[11px] text-[var(--mute)]"
          aria-hidden="true"
        >
          {paddedIndex}
        </span>

        <div className="relative size-11 shrink-0 overflow-hidden rounded-md border border-[var(--hairline)] bg-[var(--canvas)] p-1">
          <Image
            src={band.imageSrc}
            alt={band.name}
            fill
            className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
            sizes="44px"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-semibold tracking-[-0.4px] text-[var(--ink)] sm:text-2xl">
            {band.name}
          </h3>
          {band.tags?.length ? (
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {band.tags.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-[var(--hairline)] bg-[var(--canvas)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]"
                >
                  {t}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="hidden w-64 shrink-0 lg:block">
          <p className="line-clamp-2 text-sm leading-5 text-[var(--body)]">
            {band.bio}
          </p>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2 pr-1">
          <span className="hidden font-mono text-[10px] uppercase tracking-wide text-[var(--link)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block">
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
              stroke="var(--link)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </article>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-black/70"
              onClick={close}
              aria-hidden="true"
            />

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
              className="fixed top-0 right-0 bottom-0 z-50 flex w-[min(480px,100vw)] flex-col overflow-y-auto border-l border-[var(--hairline)] bg-[var(--canvas-elevated)] shadow-[var(--shadow-float)]"
            >
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--hairline)] p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-md border border-[var(--hairline)] bg-[var(--canvas)] p-1.5">
                    <Image
                      src={band.imageSrc}
                      alt={band.name}
                      fill
                      className="object-contain p-1"
                      sizes="64px"
                    />
                  </div>

                  <div>
                    <h2 className="text-3xl font-semibold tracking-[-1.28px] text-[var(--ink)]">
                      {band.name}
                    </h2>
                    {band.tags?.length ? (
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {band.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-md border border-[var(--hairline)] bg-[var(--canvas)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>

                <button
                  onClick={close}
                  aria-label="Close panel"
                  className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-md border border-[var(--hairline)] text-[var(--mute)] transition-colors hover:bg-[var(--canvas)] hover:text-[var(--ink)]"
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

              <div className="flex-1 space-y-5 p-6 sm:p-8">
                {band.intro.map((para, i) => (
                  <p key={i} className="text-sm leading-6 text-[var(--body)]">
                    {para}
                  </p>
                ))}
              </div>

              <div className="shrink-0 border-t border-[var(--hairline)] p-6 sm:p-8">
                <p className="border-l-2 border-[var(--link)] pl-2.5 font-mono text-[11px] uppercase tracking-wide text-[var(--link)]">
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
