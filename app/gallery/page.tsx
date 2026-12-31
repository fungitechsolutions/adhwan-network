import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ImageGallery } from "@/components/image-gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Concert and festival photos from Butwal",
  description:
    "Photos and video stills from Adhwan Network's festivals, concerts and club nights in Butwal and Tilottama, Nepal.",
  path: "/gallery",
});

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col bg-[var(--canvas)] font-body text-[var(--ink)]">
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <ImageGallery />
      </main>
      <Footer />
    </div>
  );
}
