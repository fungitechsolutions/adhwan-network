"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks } from "@/constants/nav";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled && !open && "bg-black/85",
        )}
      >
        <div className="shell flex h-20 items-center justify-between">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            aria-label="Adhwan Network home"
            className="focus-ring"
          >
            <Image
              src="/assets/logo.png"
              alt=""
              width={1170}
              height={485}
              sizes="150px"
              preload
              className="h-auto w-[130px] sm:w-[145px]"
            />
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="focus-ring -mr-2 flex size-12 cursor-pointer flex-col items-center justify-center gap-2"
          >
            <span
              className={cn(
                "h-0.5 w-8 bg-white transition-transform duration-300",
                open && "translate-y-[5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-0.5 w-8 bg-white transition-transform duration-300",
                open && "-translate-y-[5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="site-menu"
            aria-label="Primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOutExpo }}
            className="fixed inset-0 z-40 overflow-x-hidden overflow-y-auto overscroll-contain bg-black"
          >
            <div aria-hidden className="glow -right-[30%] -bottom-[40%]" />
            <ul className="relative z-10 flex min-h-full flex-col items-center justify-center gap-1 pt-24 pb-10">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.035,
                    ease: easeOutExpo,
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="display focus-ring block px-4 py-1 text-[clamp(2rem,7.6svh,4.5rem)] transition-colors hover:text-[var(--brand-green)]"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
