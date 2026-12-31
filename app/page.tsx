import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutUs } from "@/components/sections/AboutUs";
import { Artists } from "@/components/sections/Artists";
import { EventLog } from "@/components/sections/EventLog";
import { Founder } from "@/components/sections/Founder";
import { Hero } from "@/components/sections/Hero";
import { HowItsMade } from "@/components/sections/HowItsMade";
import { NextShow } from "@/components/sections/NextShow";
import { Rewind } from "@/components/sections/Rewind";
import { SponsorUs } from "@/components/sections/SponsorUs";
import { Venues } from "@/components/sections/Venues";
import { Watch } from "@/components/sections/Watch";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { organizationData, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: { absolute: "Adhwan Network | Concerts and festivals in Butwal, Nepal" },
  description:
    "Adhwan Network runs concerts, music festivals and club nights in Butwal and Tilottama, Nepal. See past shows, artists and venues, or bring us your event.",
  path: "/",
});

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-[var(--canvas)] font-body text-[var(--ink)]">
      <JsonLd data={organizationData} />
      <Navbar />
      <main className="w-full flex-1 overflow-x-clip">
        <Hero />
        <AboutUs />
        <WhatWeDo />
        <Rewind />
        <HowItsMade />
        <NextShow />
        <EventLog />
        <Artists />
        <Founder />
        <Watch />
        <Venues />
        <SponsorUs />
      </main>
      <Footer />
    </div>
  );
}
