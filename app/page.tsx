import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { AboutUs } from "@/components/sections/AboutUs";
import { RewindFest } from "@/components/sections/RewindFest";
import { LiveForLife } from "@/components/sections/LiveForLife";
import { ArtistsBands } from "@/components/sections/ArtistsBands";
import { SponsorUs } from "@/components/sections/SponsorUs";
import Timeline from "@/components/sections/Timeline";
import UpcomingShows from "@/components/sections/UpcomingShows";
import FounderSection from "@/components/sections/Founder";
import { EventCard } from "@/components/ui/EventCard";
import Events from "@/components/sections/Events";
import GallerySection from "@/components/sections/Gallery";
import LocationMap from "@/components/sections/LocationMap";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutUs />
        <Timeline />
        <UpcomingShows />
        <FounderSection />
        {/* <RewindFest /> */}
        {/* <LiveForLife /> */}
        <Events />
        <ArtistsBands />
        <GallerySection />
        <SponsorUs />
        <LocationMap />
      </main>
      <Footer />
    </div>
  );
}
