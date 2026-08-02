"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { companyInfo } from "@/utils/company-info";

type ShowStatus = "on-sale" | "coming-soon" | "completed";

interface Show {
  id: string;
  status: ShowStatus;
  dateDisplay: string;
  dateSub: string;
  title: string;
  location: string;
  detail?: string;
}

const shows: Show[] = [
  {
    id: "rewind-sequel",
    status: "on-sale",
    dateDisplay: "18–19",
    dateSub: "APR 2026",
    title: "Rewind Fest — The Sequel",
    location: "Kailash Path, Butwal-14, Rupandehi",
    detail: "Baisakh 5–6, 2083 B.S.",
  },
  {
    id: "pokhara-chapter",
    status: "coming-soon",
    dateDisplay: "TBA",
    dateSub: "LATE 2026",
    title: "Adhwan Live — Pokhara Chapter",
    location: "Pokhara Metropolitan City, Gandaki Province",
  },
  {
    id: "heritage-live",
    status: "coming-soon",
    dateDisplay: "TBA",
    dateSub: "2026",
    title: "Heritage Live — Lumbini Zone",
    location: "Lumbini UNESCO Heritage Grounds, Rupandehi",
  },
  {
    id: "rewind-v1",
    status: "completed",
    dateDisplay: "MAY",
    dateSub: "2024",
    title: "Rewind Fest — Vol. 1",
    location: "Butwal, Rupandehi",
    detail: "2400+ Attendees · The Edge — 25th Anniversary",
  },
  {
    id: "chill-music-fest",
    status: "completed",
    dateDisplay: "DEC",
    dateSub: "2023",
    title: "Chill Music Fest — Inaugural Edition",
    location: "Butwal, Rupandehi",
    detail: "2700+ Attendees · Kumar Saga, Axix, Chakra, Amadhyam",
  },
];

const statusLabel: Record<ShowStatus, string> = {
  "on-sale": "On sale",
  "coming-soon": "Coming soon",
  completed: "Completed",
};

export default function UpcomingShows() {
  const featured =
    shows.find((s) => s.status === "on-sale") ??
    shows.find((s) => s.status === "coming-soon") ??
    shows[0];
  const rest = shows.filter((s) => s.id !== featured.id);
  const upcomingCount = shows.filter((s) => s.status !== "completed").length;
  const pastCount = shows.filter((s) => s.status === "completed").length;

  return (
    <section
      id="upcoming-shows"
      className="scroll-mt-20 bg-[var(--canvas)] px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader
          eyebrow="Live calendar"
          title="Upcoming shows"
          description="One night to watch — everything else stays on the rail."
          action={
            <p className="font-mono text-xs text-[var(--mute)]">
              {upcomingCount} upcoming · {pastCount} past
            </p>
          }
        />

        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="relative mt-12 overflow-hidden border-y border-[var(--hairline)] py-12 sm:py-16"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 70% 80% at 0% 50%, color-mix(in oklab, var(--link) 18%, transparent), transparent 70%)",
            }}
            aria-hidden
          />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wide text-[var(--link)]">
                Next up · {statusLabel[featured.status]}
              </p>
              <p className="mt-5 text-[clamp(4.5rem,14vw,8rem)] font-semibold leading-none tracking-[-4px] text-[var(--ink)]">
                {featured.dateDisplay}
              </p>
              <p className="mt-3 font-mono text-sm uppercase tracking-wide text-[var(--mute)]">
                {featured.dateSub}
              </p>
            </div>

            <div className="max-w-xl lg:justify-self-end">
              <h3 className="text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.1] tracking-[-1.2px] text-[var(--ink)]">
                {featured.title}
              </h3>
              <p className="mt-4 text-base leading-6 text-[var(--body)]">
                {featured.location}
                {featured.detail ? (
                  <>
                    <br />
                    <span className="text-[var(--mute)]">{featured.detail}</span>
                  </>
                ) : null}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {featured.status === "on-sale" && companyInfo.facebookLink ? (
                  <InteractiveHoverButton href={companyInfo.facebookLink}>
                    Get tickets
                  </InteractiveHoverButton>
                ) : (
                  <InteractiveHoverButton href="#sponsor">
                    Partner for this night
                  </InteractiveHoverButton>
                )}
              </div>
            </div>
          </div>
        </motion.article>

        <ul className="mt-4">
          {rest.map((show, i) => {
            const done = show.status === "completed";
            return (
              <motion.li
                key={show.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: 0.04 * i,
                  ease: easeOutExpo,
                }}
                className={`grid grid-cols-[4.5rem_1fr] gap-4 border-b border-[var(--hairline)] py-5 sm:grid-cols-[6rem_1fr_auto] sm:items-baseline sm:gap-8 ${
                  done ? "opacity-50" : ""
                }`}
              >
                <div>
                  <p className="text-lg font-semibold leading-none tracking-[-0.6px] text-[var(--ink)]">
                    {show.dateDisplay}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]">
                    {show.dateSub}
                  </p>
                </div>

                <div className="min-w-0">
                  <h4 className="text-base font-semibold tracking-[-0.3px] text-[var(--ink)]">
                    {show.title}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--body)]">
                    {show.location}
                    {show.detail ? ` · ${show.detail}` : ""}
                  </p>
                </div>

                <p className="col-span-2 font-mono text-[10px] uppercase tracking-wide text-[var(--mute)] sm:col-span-1 sm:text-right">
                  {statusLabel[show.status]}
                </p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
