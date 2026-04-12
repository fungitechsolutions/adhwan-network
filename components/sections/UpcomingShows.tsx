"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { bebas, instrumentSerif, ibmPlexMono } from "../../font";

type ShowStatus = "on-sale" | "coming-soon" | "completed";

interface Show {
  id: string;
  status: ShowStatus;
  dateDisplay: string;
  dateSub: string;
  title: string;
  location: string;
  detail?: string;
  ctaType: "book" | "notify" | "none";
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
    ctaType: "book",
  },
  {
    id: "pokhara-chapter",
    status: "coming-soon",
    dateDisplay: "TBA",
    dateSub: "LATE 2026",
    title: "Adhwan Live — Pokhara Chapter",
    location: "Pokhara Metropolitan City, Gandaki Province",
    ctaType: "notify",
  },
  {
    id: "heritage-live",
    status: "coming-soon",
    dateDisplay: "TBA",
    dateSub: "2026",
    title: "Heritage Live — Lumbini Zone",
    location: "Lumbini UNESCO Heritage Grounds, Rupandehi",
    ctaType: "notify",
  },
  {
    id: "rewind-v1",
    status: "completed",
    dateDisplay: "MAY",
    dateSub: "2024",
    title: "Rewind Fest — Vol. 1",
    location: "Butwal, Rupandehi",
    detail: "2400+ Attendees · The Edge — 25th Anniversary",
    ctaType: "none",
  },
  {
    id: "chill-music-fest",
    status: "completed",
    dateDisplay: "DEC",
    dateSub: "2023",
    title: "Chill Music Fest — Inaugural Edition",
    location: "Butwal, Rupandehi",
    detail: "2700+ Attendees · Kumar Saga, Axix, Chakra, Amadhyam",
    ctaType: "none",
  },
];

const statusConfig: Record<
  ShowStatus,
  { label: string; dotColor: string; labelColor: string }
> = {
  "on-sale": {
    label: "On Sale Now",
    dotColor: "var(--accent-hex)",
    labelColor: "var(--accent-hex)",
  },
  "coming-soon": {
    label: "Coming Soon",
    dotColor: "var(--tertiary-hex)",
    labelColor: "var(--tertiary-hex)",
  },
  completed: {
    label: "Completed",
    dotColor: "rgba(255,255,255,0.2)",
    labelColor: "rgba(255,255,255,0.25)",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.07 } },
};

function StatusDot({ status }: { status: ShowStatus }) {
  const cfg = statusConfig[status];

  return (
    <span className="relative inline-flex items-center justify-center w-4 h-4 shrink-0">
      <span
        className="absolute inline-flex w-full h-full rounded-full opacity-0"
        style={{
          background: cfg.dotColor,
          animation:
            status !== "completed"
              ? "ping 2s cubic-bezier(0,0,0.2,1) infinite"
              : "none",
        }}
      />
      <span
        className="relative inline-flex w-2 h-2 rounded-full"
        style={{ background: cfg.dotColor }}
      />
    </span>
  );
}

// function NotifyButton() {
//   return (
//     <button
//       type="button"
//       className="group flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase transition-all duration-200 border"
//       style={{
//         fontFamily: "var(--font-ibm-plex-mono)",
//         color: "var(--tertiary-hex)",
//         borderColor: "rgba(32,168,224,0.3)",
//         background: "rgba(32,168,224,0.04)",
//       }}
//       onMouseEnter={(e) => {
//         (e.currentTarget as HTMLButtonElement).style.background =
//           "rgba(32,168,224,0.1)";
//         (e.currentTarget as HTMLButtonElement).style.borderColor =
//           "rgba(32,168,224,0.5)";
//       }}
//       onMouseLeave={(e) => {
//         (e.currentTarget as HTMLButtonElement).style.background =
//           "rgba(32,168,224,0.04)";
//         (e.currentTarget as HTMLButtonElement).style.borderColor =
//           "rgba(32,168,224,0.3)";
//       }}
//     >
//       {/* Bell icon — inline SVG, no emoji */}
//       <svg
//         width="12"
//         height="12"
//         viewBox="0 0 16 16"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="1.5"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         aria-hidden="true"
//       >
//         <path d="M8 1a5 5 0 0 0-5 5v3l-1.5 2h13L13 9V6a5 5 0 0 0-5-5Z" />
//         <path d="M6.5 13.5a1.5 1.5 0 0 0 3 0" />
//       </svg>
//       Notify Me
//     </button>
//   );
// }

/*
function BookButton() {
  return (
    <button
      type="button"
      className="flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase transition-all duration-200"
      style={{
        fontFamily: "var(--font-ibm-plex-mono)",
        color: "#0a0a0a",
        background: "var(--accent-hex)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.opacity = "0.88";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.opacity = "1";
      }}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M2 8h12M9 3l5 5-5 5" />
      </svg>
      Book Tickets
    </button>
  );
}
*/

function ShowRow({ show, index }: { show: Show; index: number }) {
  const isCompleted = show.status === "completed";
  const isOnSale = show.status === "on-sale";
  const cfg = statusConfig[show.status];

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative group"
    >
      {/* Separator line */}
      {index !== 0 && (
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: isCompleted
              ? "rgba(255,255,255,0.04)"
              : "rgba(255,255,255,0.07)",
          }}
        />
      )}

      {/* On-sale left accent bar */}
      {isOnSale && (
        <div
          className="absolute left-0 top-0 bottom-0 w-0.5"
          style={{ background: "var(--accent-hex)" }}
        />
      )}

      <div
        className={`
          flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8
          px-6 py-6 sm:py-5 transition-colors duration-200
          ${isCompleted ? "" : "hover:bg-white/2"}
          ${isOnSale ? "pl-8" : ""}
        `}
        style={{
          filter: isCompleted ? "grayscale(1)" : "none",
          opacity: isCompleted ? 0.38 : 1,
        }}
      >
        {/* Date column */}
        <div className="shrink-0 w-20 sm:w-24">
          <p
            className={`${bebas.className} text-[2.2rem] sm:text-[2.6rem] leading-none tracking-wide`}
            style={{
              color: isCompleted
                ? "rgba(255,255,255,0.5)"
                : isOnSale
                  ? "var(--accent-hex)"
                  : "rgba(255,255,255,0.9)",
            }}
          >
            {show.dateDisplay}
          </p>
          <p
            className={`${ibmPlexMono.className} text-[9px] tracking-[0.2em] mt-0.5`}
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            {show.dateSub}
          </p>
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          {/* Status pill */}
          <div className="flex items-center gap-2 mb-2">
            <StatusDot status={show.status} />
            <span
              className={`${ibmPlexMono.className} text-[9px] tracking-[0.22em] uppercase`}
              style={{ color: cfg.labelColor }}
            >
              {cfg.label}
            </span>
          </div>

          {/* Title */}
          <h3
            className={`${instrumentSerif.className} text-[18px] sm:text-[20px] leading-snug mb-1`}
            style={{
              color: isCompleted ? "rgba(255,255,255,0.6)" : "#fff",
            }}
          >
            {show.title}
          </h3>

          {/* Location + detail */}
          <p
            className={`${ibmPlexMono.className} text-[10px] tracking-widest`}
            style={{ color: "rgba(255,255,255,0.28)" }}
          >
            {show.location}
            {show.detail && (
              <>
                <span
                  className="mx-2"
                  style={{ color: "rgba(255,255,255,0.12)" }}
                >
                  |
                </span>
                {show.detail}
              </>
            )}
          </p>
        </div>

        {/* CTA column */}
        <div className="shrink-0">
          {/* Book tickets button — COMMENTED OUT (no ticketing feature yet) */}
          {/* {show.ctaType === "book" && <BookButton />} */}

          {/* {show.ctaType === "notify" && <NotifyButton />} */}

          {show.ctaType === "none" && (
            <div
              className={`${ibmPlexMono.className} flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase`}
              style={{ color: "rgba(255,255,255,0.2)" }}
            >
              {/* Checkmark icon */}
              <svg
                width="11"
                height="11"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 8l4 4 8-8" />
              </svg>
              Completed
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function UpcomingShows() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  const listRef = useRef<HTMLDivElement>(null);
  const listInView = useInView(listRef, { once: true, margin: "-60px" });

  const upcoming = shows.filter((s) => s.status !== "completed");
  const past = shows.filter((s) => s.status === "completed");

  return (
    <>
      {/* Keyframes injected once */}
      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>

      <section
        id="upcoming-shows"
        className="relative py-24 px-4 sm:px-6 lg:px-12 overflow-hidden"
        style={{ background: "#0a0a0a" }}
      >
        {/* Subtle horizontal rule from top */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "rgba(255,255,255,0.05)" }}
        />

        {/* Faint accent glow */}
        <div
          className="absolute top-0 right-0 w-125 h-100 pointer-events-none opacity-[0.03]"
          style={{
            background:
              "radial-gradient(ellipse at top right, var(--secondary-hex) 0%, transparent 65%)",
          }}
        />

        <div className="relative max-w-6xl mx-auto">
          {/* ── Header ── */}
          <motion.div
            ref={headerRef}
            initial="hidden"
            animate={headerInView ? "visible" : "hidden"}
            variants={stagger}
            className="mb-14"
          >
            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`${ibmPlexMono.className} text-[10px] tracking-[0.3em] uppercase mb-3`}
              style={{ color: "var(--secondary-hex)" }}
            >
              Live In
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col  items-start md:flex-row md:items-end md:gap-5"
            >
              <h2
                className={`${bebas.className} text-[clamp(2.8rem,6vw,4.5rem)] leading-none tracking-wide`}
                style={{ color: "rgba(255,255,255,0.92)" }}
              >
                Upcoming Shows
              </h2>
              <div
                className="mb-2 h-px flex-1 max-w-25"
                style={{ background: "rgba(255,255,255,0.07)" }}
              />
              <p
                className={`${ibmPlexMono.className} mb-2 text-[10px] tracking-[0.2em] uppercase shrink-0`}
                style={{ color: "rgba(255,255,255,0.2)" }}
              >
                {upcoming.length} Upcoming · {past.length} Past
              </p>
            </motion.div>
          </motion.div>

          {/* ── Show list ── */}
          <motion.div
            ref={listRef}
            initial="hidden"
            animate={listInView ? "visible" : "hidden"}
            variants={stagger}
            className="border"
            style={{ borderColor: "rgba(255,255,255,0.07)" }}
          >
            {/* Upcoming shows */}
            {upcoming.map((show, i) => (
              <ShowRow key={show.id} show={show} index={i} />
            ))}

            {/* Divider between upcoming and past */}
            <div
              className="flex items-center gap-4 px-6 py-3"
              style={{ background: "rgba(255,255,255,0.015)" }}
            >
              <div
                className="h-px flex-1"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
              <p
                className={`${ibmPlexMono.className} text-[9px] tracking-[0.25em] uppercase`}
                style={{ color: "rgba(255,255,255,0.18)" }}
              >
                Past Events
              </p>
              <div
                className="h-px flex-1"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
            </div>

            {/* Past shows */}
            {past.map((show, i) => (
              <ShowRow
                key={show.id}
                show={show}
                index={upcoming.length + 1 + i}
              />
            ))}
          </motion.div>

          {/* ── Footer note ── */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`${ibmPlexMono.className} text-[10px] tracking-[0.15em] mt-6 text-center`}
            style={{ color: "rgba(255,255,255,0.14)" }}
          >
            More shows to be announced — follow @adhwannetwork for updates
          </motion.p>
        </div>
      </section>
    </>
  );
}
