import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutUs } from "@/components/sections/AboutUs";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
// import Events from "@/components/sections/Events";
import { WorkProcess } from "@/components/sections/WorkProcess";
import GallerySection from "@/components/sections/Gallery";
import { LogoCloud } from "@/components/logo-cloud";
import ReactLenis from "lenis/react";

const Timeline = dynamic(() => import("@/components/sections/Timeline"));
const UpcomingShows = dynamic(
  () => import("@/components/sections/UpcomingShows"),
);
const FounderSection = dynamic(() => import("@/components/sections/Founder"));
const ArtistsBands = dynamic(() =>
  import("@/components/sections/ArtistsBands").then((m) => m.ArtistsBands),
);
const SponsorUs = dynamic(() =>
  import("@/components/sections/SponsorUs").then((m) => m.SponsorUs),
);
const LocationMap = dynamic(() => import("@/components/sections/LocationMap"));

export default function Home() {
  return (
    <ReactLenis root>
      <div className="flex min-h-dvh flex-col bg-[var(--canvas)] text-[var(--ink)]">
        <Navbar />
        <main className="w-full flex-1">
          <Hero />
          <LogoCloud />
          <AboutUs />
          <WhatWeDo />
          <Timeline />
          <UpcomingShows />
          {/* <Events /> */}
          <WorkProcess />
          <GallerySection />
          <FounderSection />
          <ArtistsBands />
          <SponsorUs />
          <LocationMap />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}
