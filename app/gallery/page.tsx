import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ImageGallery } from "@/components/image-gallery";
import { SmoothCursor } from "@/components/ui/smooth-cursor";

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col bg-[var(--canvas)] text-[var(--ink)]">
      <SmoothCursor />
      <Navbar />
      <main className="flex-1">
        <ImageGallery />
      </main>
      <Footer />
    </div>
  );
}
