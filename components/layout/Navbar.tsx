"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { navLinks } from "@/constants/nav";

/**
 * All colours come from CSS variables declared in globals.css (or written
 * at runtime by injectTheme() from @/constants/site-theme).
 * To change the palette, edit site-theme.ts — no changes needed here.
 */

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  if (id === "top") {
    history.replaceState(null, "", " ");
  } else {
    history.replaceState(null, "", `#${id}`);
  }
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("top");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = useMemo(() => navLinks, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = links.map((l) => l.id).filter((id) => id !== "top");
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((x): x is HTMLElement => Boolean(x));

    if (sections.length === 0) return;

    function computeActive() {
      if (window.scrollY < 120) {
        setActiveId("top");
        return;
      }

      const targetY = 96;
      let bestId = sections[0]?.id ?? "top";
      let bestDist = Number.POSITIVE_INFINITY;

      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - targetY);
        if (rect.bottom >= targetY && dist < bestDist) {
          bestDist = dist;
          bestId = el.id;
        }
      }

      setActiveId(bestId);
    }

    computeActive();
    let raf = 0;
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(computeActive);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [links]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent transition-all duration-300",
        scrolled &&
          "border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-lg",
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / home button */}
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            scrollToId("top");
          }}
          className={cn(
            "group inline-flex items-center gap-2 rounded-none border border-transparent px-1 py-1 text-left outline-none",
            "focus-visible:border-[var(--border)] focus-visible:ring-1 focus-visible:ring-[var(--accent-hex)]/30",
          )}
          aria-label="Go to top"
        >
          <span className="relative size-36 shrink-0 overflow-hidden bg-transparent">
            <Image
              src="/assets/adhwan-network.PNG"
              alt="Adhwan Network logo"
              fill
              className="object-contain p-1"
              sizes="170px"
              priority
            />
          </span>
        </button>

        {/* Menu toggle — always visible */}
        <button
          type="button"
          className={cn(
            "relative flex size-12 items-center justify-center transition-colors duration-200",
            open
              ? "text-[var(--accent-hex)]"
              : "text-[var(--foreground)] hover:text-[var(--accent-hex)]",
          )}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="absolute"
              >
                <XIcon weight="bold" size={26} />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="absolute"
              >
                <ListIcon weight="bold" size={26} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Full-width drawer menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xl"
          >
            <motion.nav
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
                delay: 0.05,
              }}
              className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8"
              aria-label="Navigation"
            >
              <div className="grid gap-1.5">
                {links.map((l, i) => (
                  <motion.button
                    key={l.id}
                    type="button"
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      duration: 0.25,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.06 * i,
                    }}
                    onClick={() => {
                      setOpen(false);
                      scrollToId(l.id);
                    }}
                    className={cn(
                      "group flex min-h-[3rem] sm:min-h-[3.25rem] w-full items-center gap-3 rounded-none border-l-2 px-4 text-left text-[clamp(0.85rem,2vw,1.1rem)] font-semibold tracking-[0.22em] transition-all duration-200",
                      activeId === l.id
                        ? "border-l-[var(--accent-hex)] bg-[var(--accent-hex)]/8 text-[var(--accent-hex)]"
                        : "border-l-transparent text-[var(--foreground-muted)] hover:border-l-[var(--accent-hex)]/40 hover:bg-[var(--background-alt)] hover:text-[var(--foreground)]",
                    )}
                  >
                    <span className="inline-block w-6 text-[11px] sm:text-xs tabular-nums opacity-40 group-hover:opacity-70 transition-opacity">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {l.label.toUpperCase()}
                  </motion.button>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
