import Image from "next/image";
import Link from "next/link";
import { PageLights } from "@/components/ui/PageLights";
import { ClipReveal } from "@/components/ui/Reveal";
import { events, nextShow, youtubeUrl } from "@/constants/events";

type Still = { src: string; alt: string; title: string; href: string };

const EXTRA: Still[] = [
  {
    src: "/assets/events/rewind-fest-street-promo.jpg",
    alt: "Five people on a Butwal street filming a Rewind Fest promo",
    title: "Rewind Fest street promo",
    href: youtubeUrl("FV5fzRQmKvo"),
  },
  {
    src: "/assets/events/bimbaakash-riser.jpg",
    alt: "3D design of the drum riser and LED wall for Bartika Eam Rai's show",
    title: "Bimbaakash stage design",
    href: youtubeUrl("g_xgPHCw9AE"),
  },
  {
    src: "/assets/events/amadhyam-yaad.jpg",
    alt: "Amadhyam sitting on temple steps with an acoustic guitar",
    title: "Amadhyam, Yaad",
    href: youtubeUrl("TPcNlOb4O4s"),
  },
  {
    src: "/assets/events/chill-fest-manimukunda.jpg",
    alt: "Students gathered for the Chill Music Fest visit to Manimukunda College",
    title: "Chill Music Fest at Manimukunda College",
    href: youtubeUrl("kwKh6O0-G5w"),
  },
];

const STILLS: Still[] = [
  ...events.map((e) => ({
    src: e.image,
    alt: e.imageAlt,
    title: `${e.title}, ${e.year}`,
    href: `/events/${e.id}`,
  })),
  ...EXTRA,
  {
    src: nextShow.image,
    alt: nextShow.imageAlt,
    title: `${nextShow.title}, coming next`,
    href: youtubeUrl(nextShow.videoId),
  },
];

/** Wide and narrow frames in turn, two to a row. */
const SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-4",
];

export function ImageGallery() {
  return (
    <section className="relative pt-36 pb-24 sm:pt-44 sm:pb-32">
      <PageLights />
      <div className="shell relative z-10">
        <h1 className="display overflow-hidden pt-[0.06em] text-center text-[clamp(4rem,14vw,12rem)] leading-none">
          <span className="line-up block">Gallery</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-center text-[17px] leading-7">
          Stills from our own footage. Pick one to see more.
        </p>
        <ul className="mt-14 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-6">
          {STILLS.map((s, i) => (
            <li key={s.src} className={SPANS[i % SPANS.length]}>
              <Link
                href={s.href}
                {...(s.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="focus-ring group block"
              >
                <ClipReveal className="relative h-64 sm:h-72 lg:h-[clamp(280px,27vw,400px)]">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    loading={i < 3 ? "eager" : "lazy"}
                    sizes="(min-width: 1344px) 850px, (min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </ClipReveal>
                <p className="mt-3 pb-3 text-base group-hover:text-[var(--brand-green)]">
                  {s.title}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
