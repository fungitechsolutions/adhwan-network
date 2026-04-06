"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { navLinks } from "@/constants/nav";
import { Button } from "@/components/ui/button";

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

      // Pick the section whose top is closest to the navbar region.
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
        "sticky top-0 z-50 border-b border-transparent transition-colors",
        scrolled && "border-border bg-background/70 backdrop-blur",
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            scrollToId("top");
          }}
          className="group inline-flex items-center gap-2 rounded-none border border-transparent px-1 py-1 text-left outline-none focus-visible:border-border focus-visible:ring-1 focus-visible:ring-(--accent-hex)/30"
          aria-label="Go to top"
        >
          <span className="relative size-24 shrink-0 overflow-hidden  bg-background/20">
            <Image
              src="/assets/adhwan-network.PNG"
              alt="Adhwan Network logo"
              fill
              className="object-contain p-1.5"
              sizes="96px"
              priority
            />
          </span>
        </button>

        <nav
          className="hidden items-center gap-2 md:flex"
          aria-label="Primary navigation"
        >
          {links.map((l) => (
            <NavItem
              key={l.id}
              id={l.id}
              label={l.label}
              active={activeId === l.id}
              onSelect={() => scrollToId(l.id)}
            />
          ))}
        </nav>

        <Button
          variant="outline"
          size="icon"
          className="rounded-none md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X weight="bold" /> : <List weight="bold" />}
        </Button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background/90 backdrop-blur md:hidden"
          >
            <motion.nav
              initial={{ y: -6 }}
              animate={{ y: 0 }}
              exit={{ y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8"
              aria-label="Mobile navigation"
            >
              <div className="grid gap-2">
                {links.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      scrollToId(l.id);
                    }}
                    className={cn(
                      "h-10 w-full rounded-none border border-border bg-background/30 px-3 text-left text-xs tracking-[0.28em] transition-colors",
                      activeId === l.id
                        ? "border-(--accent-hex) text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {l.label.toUpperCase()}
                  </button>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function NavItem({
  id,
  label,
  active,
  onSelect,
}: {
  id: string;
  label: string;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "h-9 rounded-none border px-3 text-xs tracking-[0.28em] transition-all outline-none",
        "focus-visible:ring-1 focus-visible:ring-(--accent-hex)/30",
        active
          ? "border-(--accent-hex) bg-background/40 text-foreground"
          : "border-border bg-background/20 text-muted-foreground hover:border-foreground/25 hover:text-foreground",
      )}
      aria-current={id !== "top" && active ? "page" : undefined}
    >
      {label.toUpperCase()}
    </button>
  );
}
