"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { bebas, instrumentSerif, ibmPlexMono } from "../../font";

/**
 * All colours reference CSS variables from site-theme.ts / globals.css.
 * To change the palette, edit site-theme.ts only.
 *
 * Key substitutions made:
 *  #0a0a0a              → var(--background) / var(--background-alt)
 *  rgba(255,255,255,…)  → var(--foreground) / var(--foreground-muted) / var(--border)
 *  rgba(136,192,64,…)   → var(--accent-green) with opacity via color-mix()
 *  var(--accent-hex)    → unchanged (already a token)
 */

interface Artist {
  number: string;
  name: string;
  genre: string;
  isHeadline?: boolean;
  note?: string;
}

interface TimelineEvent {
  id: string;
  number: string;
  title: string;
  year: string;
  badge: string;
  badgeIcon: string;
  date: string;
  venue: string;
  attendees: string;
  descriptions: string[];
  lineupLabel: string;
  artists: Artist[];
  quote?: string;
}

const events: TimelineEvent[] = [
  {
    id: "chill-music-fest",
    number: "01",
    title: "Chill Music Fest",
    year: "2023",
    badge: "Inaugural Edition",
    badgeIcon: "✦",
    date: "December 2023",
    venue: "Butwal, Rupandehi\nLumbini Province, Nepal",
    attendees: "2700+",
    descriptions: [
      "This was where everything started. Chill Music Fest 2023 was Adhwan Network&apos;s first public statement — a carefully curated, intimate yet powerful evening of live music that proved one thing definitively: Butwal was hungry for this.",
      "Held in December 2023, the festival brought together four of Nepal&apos;s most compelling acts. The night was electric from the first note to the last chord — and the 2,700-strong crowd that packed the venue made sure every single performer knew it. More than an event, Chill Music Fest was a declaration. Adhwan Network had arrived.",
      "For many in the audience that night, it was their first time experiencing a festival-grade live production in their own city. That first-time feeling — that was the whole point.",
    ],
    lineupLabel: "Performing Artists — Lineup",
    artists: [
      {
        number: "01",
        name: "Kumar Saga & The Kwopa",
        genre: "Indie / Folk Rock",
      },
      { number: "02", name: "Axix", genre: "Alternative" },
      { number: "03", name: "Chakra", genre: "Rock" },
      { number: "04", name: "Amadhyam", genre: "Fusion / Roots" },
    ],
  },
  {
    id: "rewind-fest",
    number: "02",
    title: "Rewind Fest",
    year: "2024",
    badge: "Historic Milestone — 25th Anniversary",
    badgeIcon: "★",
    date: "May 2024",
    venue: "Butwal, Rupandehi\nLumbini Province, Nepal",
    attendees: "2400+",
    descriptions: [
      "Rewind Fest was Adhwan Network&apos;s second production — and it was a declaration of scale. Bigger stage. Bigger production. And a headline act that needed no introduction to an entire generation of Nepal&apos;s music lovers.",
      "The Edge — one of Nepal&apos;s most celebrated and enduring rock bands — chose Rewind Fest as the stage to mark their extraordinary 25th anniversary. Twenty-five years of music history, brought to Butwal. The significance of that choice was not lost on anyone in the crowd.",
      "For a band of The Edge&apos;s stature to celebrate such a milestone in western Nepal rather than in Kathmandu or abroad was a statement in itself — a statement that Adhwan Network made possible. The 2,400-strong audience bore witness to something genuinely historic: a 25-year celebration that Butwal hosted, and Butwal owned.",
      "After two festivals and 5,100 attendees, one thing was clear: this was only the beginning.",
    ],
    lineupLabel: "Headline Act — Lineup",
    artists: [
      {
        number: "★",
        name: "The Edge",
        genre: "Nepal Rock",
        isHeadline: true,
        note: "Celebrating 25 Years",
      },
    ],
    quote:
      "Two festivals. Two sold-out nights. Over 5,100 people who showed up and proved that Butwal was ready.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

function EventBlock({ event, index }: { event: TimelineEvent; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      id="events"
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={stagger}
      className={`relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-0 ${
        isEven ? "" : "lg:[direction:rtl]"
      }`}
    >
      {/* ── Content side ── */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`lg:[direction:ltr] pb-16 lg:pb-24 ${isEven ? "lg:pr-16" : "lg:pl-16"}`}
      >
        {/* Event number + year label */}
        <div className="flex items-baseline gap-3 mb-5">
          <span
            className={`${ibmPlexMono.className} text-[11px] tracking-[0.2em] uppercase`}
            style={{ color: "var(--accent-hex)" }}
          >
            Event {event.number}
          </span>
          <span
            className={`${ibmPlexMono.className} text-[11px] tracking-widest uppercase`}
            style={{ color: "var(--border)" }}
          >
            —
          </span>
          <span
            className={`${ibmPlexMono.className} text-[11px] tracking-[0.15em] uppercase`}
            style={{ color: "var(--foreground-muted)" }}
          >
            {event.year}
          </span>
        </div>

        {/* Title */}
        <h2
          className={`${bebas.className} text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] tracking-wide mb-4`}
          style={{ color: "var(--foreground)" }}
        >
          {event.title}
        </h2>

        {/* Badge */}
        <div
          className={`${ibmPlexMono.className} inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase px-3 py-1.5 mb-8 border`}
          style={{
            color: "var(--accent-hex)",
            borderColor:
              "color-mix(in srgb, var(--accent-green) 35%, transparent)",
            background:
              "color-mix(in srgb, var(--accent-green) 8%, transparent)",
          }}
        >
          <span>{event.badgeIcon}</span>
          <span>{event.badge}</span>
        </div>

        {/* Meta row */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-px mb-8"
          style={{ background: "var(--border)" }} /* gap-px lines */
        >
          {[
            { label: "Date", value: event.date, mono: true },
            { label: "Venue", value: event.venue, mono: false },
            { label: "Attendees", value: event.attendees, large: true },
          ].map(({ label, value, mono, large }) => (
            <div
              key={label}
              className="px-4 py-4"
              style={{ background: "var(--background)" }}
            >
              <p
                className={`${ibmPlexMono.className} text-[10px] tracking-[0.2em] uppercase mb-2`}
                style={{ color: "var(--foreground-muted)" }}
              >
                {label}
              </p>
              {large ? (
                <p
                  className={`${bebas.className} text-4xl tracking-wide`}
                  style={{ color: "var(--secondary-hex)" }}
                >
                  {value}
                  <span
                    className={`${ibmPlexMono.className} text-[10px] tracking-widest ml-1`}
                    style={{ color: "var(--foreground-muted)" }}
                  >
                    Total Attendees
                  </span>
                </p>
              ) : (
                <p
                  className={`${mono ? ibmPlexMono.className : instrumentSerif.className} ${mono ? "text-[13px]" : "text-[14px] italic"} leading-snug`}
                  style={{
                    color: "var(--foreground)",
                    whiteSpace: "pre-line",
                  }}
                >
                  {value}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Description paragraphs */}
        <div className="space-y-4 mb-10">
          {event.descriptions.map((para, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`${instrumentSerif.className} text-[15px] sm:text-[16px] leading-relaxed`}
              style={{ color: "var(--foreground-muted)" }}
              dangerouslySetInnerHTML={{ __html: para }}
            />
          ))}
        </div>

        {/* Lineup */}
        <div>
          <p
            className={`${ibmPlexMono.className} text-[10px] tracking-[0.25em] uppercase mb-4`}
            style={{ color: "var(--foreground-muted)" }}
          >
            {event.lineupLabel}
          </p>

          <div className="space-y-px">
            {event.artists.map((artist) => (
              <div
                key={artist.name}
                className="flex items-center gap-4 px-4 py-3 transition-colors duration-200"
                style={{
                  background: artist.isHeadline
                    ? "color-mix(in srgb, var(--accent-green) 8%, transparent)"
                    : "var(--background-alt)",
                  borderLeft: artist.isHeadline
                    ? "2px solid var(--accent-hex)"
                    : "2px solid transparent",
                }}
              >
                <span
                  className={`${ibmPlexMono.className} text-[11px] w-6 shrink-0`}
                  style={{
                    color: artist.isHeadline
                      ? "var(--accent-hex)"
                      : "var(--foreground-muted)",
                  }}
                >
                  {artist.number}
                </span>
                <div className="flex-1 min-w-0">
                  <span
                    className={`${instrumentSerif.className} text-[15px]`}
                    style={{
                      color: artist.isHeadline
                        ? "var(--foreground)"
                        : "var(--foreground)",
                    }}
                  >
                    {artist.name}
                  </span>
                  {artist.note && (
                    <span
                      className={`${ibmPlexMono.className} text-[10px] ml-2`}
                      style={{ color: "var(--accent-green)" }}
                    >
                      · {artist.note}
                    </span>
                  )}
                </div>
                <span
                  className={`${ibmPlexMono.className} text-[11px] text-right shrink-0`}
                  style={{ color: "var(--foreground-muted)" }}
                >
                  {artist.genre}
                </span>
              </div>
            ))}
          </div>

          {/* Blockquote */}
          {event.quote && (
            <motion.blockquote
              variants={fadeUp}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`${instrumentSerif.className} mt-8 text-[17px] italic leading-relaxed pl-4`}
              style={{
                color: "var(--foreground-muted)",
                borderLeft:
                  "2px solid color-mix(in srgb, var(--accent-green) 40%, transparent)",
              }}
            >
              &ldquo;{event.quote}&rdquo;
            </motion.blockquote>
          )}
        </div>
      </motion.div>

      {/* ── Timeline spine ── */}
      <div className="hidden lg:flex flex-col items-center lg:[direction:ltr]">
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="relative z-10 mt-2 flex items-center justify-center"
        >
          <div
            className="w-3 h-3 rounded-full"
            style={{ background: "var(--accent-hex)" }}
          />
          <div
            className="absolute w-6 h-6 rounded-full"
            style={{
              background:
                "color-mix(in srgb, var(--accent-hex) 20%, transparent)",
            }}
          />
        </motion.div>
        <div
          className="w-px flex-1 mt-2"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--accent-hex) 35%, transparent) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Year sidebar (desktop) ── */}
      <motion.div
        variants={fadeUp}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`hidden lg:flex lg:[direction:ltr] items-start pb-24 ${
          isEven ? "lg:pl-16" : "lg:pr-16 lg:justify-end"
        }`}
      >
        <div className="pt-1">
          <p
            className={`${bebas.className} text-[clamp(4rem,6vw,7rem)] leading-none tracking-wide select-none`}
            style={{ color: "var(--border)" }} /* very faint on light bg */
          >
            {event.year}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Timeline() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-12 overflow-hidden"
      style={{ background: "var(--background-alt)" }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Cyan glow — top centre */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-72 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--accent-hex) 10%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* ── Section header ── */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          variants={stagger}
          className="mb-20 lg:mb-28"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`${ibmPlexMono.className} text-[11px] tracking-[0.3em] uppercase mb-4`}
            style={{ color: "var(--accent-hex)" }}
          >
            The Stages We&apos;ve Built
          </motion.p>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end gap-4"
          >
            <h1
              className={`${bebas.className} text-[clamp(2.5rem,6vw,4rem)] leading-none tracking-wide`}
              style={{ color: "var(--foreground)" }}
            >
              Our History
            </h1>
            <div
              className="mb-2 h-px flex-1 max-w-[120px]"
              style={{ background: "var(--border)" }}
            />
          </motion.div>
        </motion.div>

        {/* ── Timeline events ── */}
        <div className="relative">
          {/* Mobile spine */}
          <div
            className="lg:hidden absolute left-0 top-0 bottom-0 w-px"
            style={{
              background:
                "color-mix(in srgb, var(--accent-green) 20%, transparent)",
            }}
          />
          {events.map((event, i) => (
            <EventBlock key={event.id} event={event} index={i} />
          ))}
        </div>

        {/* ── Footer stat ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 pt-12 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <p
              className={`${ibmPlexMono.className} text-[10px] tracking-[0.25em] uppercase mb-1`}
              style={{ color: "var(--foreground-muted)" }}
            >
              Combined Attendance
            </p>
            <p
              className={`${bebas.className} text-5xl tracking-wide`}
              style={{ color: "var(--secondary-hex)" }}
            >
              5,100+
            </p>
          </div>
          <div className="text-right">
            <p
              className={`${ibmPlexMono.className} text-[11px] tracking-[0.2em] uppercase`}
              style={{ color: "var(--foreground-muted)" }}
            >
              Two festivals.
            </p>
            <p
              className={`${instrumentSerif.className} text-[15px] italic`}
              style={{ color: "var(--foreground-muted)" }}
            >
              This is only the beginning.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
