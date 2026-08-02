"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { navLinks } from "@/constants/nav";
import {
  RippleButton,
  RippleButtonRipples,
} from "@/components/animate-ui/components/buttons/ripple";
import { LiquidButton } from "@/components/ui/liquid-button";
import { AuroraButton } from "@/components/ui/aurora-button";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) {
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      window.location.href = id === "top" ? "/" : `/#${id}`;
    }
    return;
  }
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

  const links = useMemo(() => navLinks.filter((l) => l.id !== "top"), []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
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
        "fixed top-0 right-0 left-0 z-50 border-b transition-colors duration-200",
        open
          ? "border-[var(--hairline)] bg-[var(--canvas)]"
          : scrolled
            ? "border-[var(--hairline)] bg-[var(--canvas)]/90 backdrop-blur-md"
            : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => {
            setOpen(false);
            scrollToId("top");
          }}
          className="inline-flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)]"
          aria-label="Adhwan Network home"
        >
          <span className="relative h-11 w-40 shrink-0 sm:h-12 sm:w-44">
            <Image
              src="/assets/adhwan-network.PNG"
              alt="Adhwan Network"
              fill
              className="object-contain object-left brightness-0 invert"
              sizes="176px"
              priority
            />
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {links.slice(0, 6).map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => scrollToId(l.id)}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-normal text-[var(--body)] transition-colors",
                activeId === l.id
                  ? "bg-[var(--canvas-soft)] text-[var(--ink)]"
                  : "hover:text-[var(--ink)]",
              )}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LiquidButton
            size="sm"
            aria-label="Partner with us"
            onClick={() => scrollToId("sponsor")}
            className="hidden sm:inline-block"
          >
            Partner with us
          </LiquidButton>

          <RippleButton
            type="button"
            variant="outline"
            size="icon"
            hoverScale={1.04}
            tapScale={0.96}
            className="size-9 rounded-full border-[var(--hairline)] bg-[var(--canvas-elevated)] text-[var(--ink)] lg:hidden [--ripple-button-ripple-color:var(--ink)]"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <XIcon weight="bold" size={18} />
            ) : (
              <ListIcon weight="bold" size={18} />
            )}
            <RippleButtonRipples />
          </RippleButton>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-visible border-t border-[var(--hairline)] bg-[var(--canvas)] lg:hidden"
          >
            <nav
              className="mx-auto max-w-[1200px] px-4 py-4 sm:px-6"
              aria-label="Mobile"
            >
              <div className="grid gap-1">
                {links.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      scrollToId(l.id);
                    }}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors",
                      activeId === l.id
                        ? "bg-[var(--canvas-soft)] text-[var(--ink)]"
                        : "text-[var(--body)] hover:text-[var(--ink)]",
                    )}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 pb-1">
                <AuroraButton
                  aria-label="Partner with us"
                  onClick={() => {
                    setOpen(false);
                    scrollToId("sponsor");
                  }}
                >
                  Partner with us
                </AuroraButton>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
