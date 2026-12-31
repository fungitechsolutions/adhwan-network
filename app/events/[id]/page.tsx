import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageLights } from "@/components/ui/PageLights";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { JsonLd } from "@/components/JsonLd";
import { events } from "@/constants/events";
import { eventData, eventDate, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return events.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) return {};
  return pageMetadata({
    title: `${event.title}, ${event.venue.split(", ")[1]} ${event.year}`,
    description: `${event.summary} ${event.venue}, ${eventDate(event)}.`,
    path: `/events/${id}`,
    image: { url: event.image, alt: event.imageAlt },
  });
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) notFound();

  const event = events[index];
  const newer = events[index - 1];
  const older = events[index + 1];
  const date = eventDate(event);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--canvas)] font-body text-[var(--ink)]">
      <JsonLd data={eventData(event)} />
      <Navbar />
      <main className="relative flex-1 overflow-x-clip pt-28 pb-24 sm:pt-32">
        <PageLights />
        <article className="shell relative z-10 mt-4 sm:mt-8">
          <h1 className="display overflow-hidden pt-[0.06em] text-[clamp(3rem,9vw,8.5rem)] leading-none">
            <span className="line-up block">{event.title}</span>
          </h1>
          <p className="mt-6 text-lg font-semibold text-[var(--brand-green)]">
            {event.kind}
          </p>
          <p className="mt-2 max-w-2xl text-lg leading-8">{event.summary}</p>

          <div className="mt-10 sm:mt-14">
            <VideoPlayer
              videoId={event.videoId}
              title={event.title}
              image={event.image}
              imageAlt={event.imageAlt}
              preload
            />
          </div>

          <dl className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            <Fact term="Date">
              {date}
              {event.nepaliDate ? (
                <span className="mt-1 block font-body text-sm text-[var(--body)] normal-case">
                  {event.nepaliDate} B.S.
                </span>
              ) : null}
            </Fact>
            <Fact term="Venue">{event.venue}</Fact>
            {event.lineup.length ? (
              <Fact term="On stage">
                {event.lineup.map((name) => (
                  <span key={name} className="block">
                    {name}
                  </span>
                ))}
              </Fact>
            ) : null}
          </dl>
          {event.partners ? (
            <p className="mt-8 text-base text-[var(--body)]">
              {event.partners}
            </p>
          ) : null}
        </article>

        <nav
          aria-label="More events"
          className="shell relative z-10 mt-20 sm:mt-28"
        >
          <div className="grid gap-8 border-t border-white/35 pt-8 sm:grid-cols-2">
            {newer ? <More label="Newer event" event={newer} /> : <span />}
            {older ? (
              <More label="Older event" event={older} className="sm:text-right" />
            ) : null}
          </div>
          <div className="mt-14 text-center">
            <Link href="/#events" className="btn-pill">
              See every event
            </Link>
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  );
}

function Fact({
  term,
  children,
}: {
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-white/35 pt-5">
      <dt className="text-sm text-[var(--body)]">{term}</dt>
      <dd className="display mt-2 text-2xl leading-tight sm:text-3xl">
        {children}
      </dd>
    </div>
  );
}

function More({
  label,
  event,
  className,
}: {
  label: string;
  event: (typeof events)[number];
  className?: string;
}) {
  return (
    <Link
      href={`/events/${event.id}`}
      className={`focus-ring group block ${className ?? ""}`}
    >
      <span className="relative block aspect-[21/9] overflow-hidden">
        <Image
          src={event.image}
          alt=""
          fill
          sizes="(min-width: 640px) 50vw, 100vw"
          className="object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
        />
      </span>
      <span className="mt-5 block text-sm text-[var(--body)]">{label}</span>
      <span className="display mt-2 block text-2xl transition-colors group-hover:text-[var(--brand-green)] sm:text-3xl">
        {event.title}
      </span>
    </Link>
  );
}
