"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { easeOutExpo } from "@/lib/motion";
import { Highlighter } from "@/components/ui/highlighter";
import { ShinyButton } from "@/components/ui/shiny-button";
import {
  RippleButton,
  RippleButtonRipples,
} from "@/components/animate-ui/components/buttons/ripple";

function useIsDesktop(minWidth = 640) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${minWidth}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [minWidth]);

  return isDesktop;
}

export function Hero(): React.JSX.Element {
  const isDesktop = useIsDesktop();

  return (
    <section
      id="top"
      className="hero-mesh relative w-full overflow-x-clip pt-20 sm:pt-24"
    >
      <div className="relative mx-auto flex min-h-[min(88dvh,820px)] max-w-[1200px] flex-col justify-center px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--mute)]"
        >
          Live music production · Butwal, Nepal
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: easeOutExpo }}
          className="mt-5 max-w-3xl text-[clamp(2.5rem,7vw,3rem)] font-semibold leading-none tracking-[-2.4px] text-[var(--ink)] sm:text-5xl sm:leading-none"
        >
          Adhwan Network
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: easeOutExpo }}
          className="mt-5 max-w-xl text-base leading-6 text-[var(--body)] sm:text-lg sm:leading-7"
        >
          Festivals and fundraisers across{" "}
          <Highlighter action="underline" color="#f9cb28">
            western Nepal
          </Highlighter>{" "}
          — stages, artists, and{" "}
          <Highlighter
            key={isDesktop ? "highlight" : "underline"}
            action={isDesktop ? "highlight" : "underline"}
            color="#FF9800"
          >
            {isDesktop ? (
              <span className="relative z-10 font-medium text-[#0a0a0a]">
                nights that feel inevitable
              </span>
            ) : (
              "nights that feel inevitable"
            )}
          </Highlighter>
          .
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: easeOutExpo }}
          className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
        >
          <ShinyButton
            type="button"
            tone="light"
            onClick={() =>
              document
                .getElementById("sponsor")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="h-10 w-full rounded-full border border-black/20 bg-[var(--primary)] px-5 py-0 text-[var(--on-primary)] shadow-none hover:shadow-[0_0_24px_rgba(237,237,237,0.18)] sm:w-auto dark:bg-[var(--primary)] dark:hover:shadow-[0_0_24px_rgba(237,237,237,0.18)]"
            icon={
              <ArrowRightIcon
                size={16}
                weight="bold"
                className="text-[var(--on-primary)] transition-transform duration-300 ease-out group-hover:translate-x-1"
              />
            }
          >
            <span className="text-base font-medium tracking-normal text-[var(--on-primary)]">
              Partner with us
            </span>
          </ShinyButton>
          <RippleButton
            type="button"
            variant="outline"
            size="lg"
            hoverScale={1.02}
            tapScale={0.98}
            aria-label="See our work"
            onClick={() =>
              document
                .getElementById("events")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="h-10 w-full rounded-full border border-[var(--ink)]/40 bg-[var(--canvas-elevated)] px-5 text-base font-medium text-[var(--ink)] sm:w-auto [--ripple-button-ripple-color:var(--ink)]"
          >
            See our work
            <RippleButtonRipples />
          </RippleButton>
        </motion.div>
      </div>
    </section>
  );
}
