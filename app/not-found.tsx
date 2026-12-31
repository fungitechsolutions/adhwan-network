import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageLights } from "@/components/ui/PageLights";
import { Record } from "@/components/ui/Record";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-[var(--canvas)] font-body text-[var(--ink)]">
      <Navbar />
      <main className="relative flex flex-1 items-center overflow-x-clip pt-28 pb-20 sm:pb-28">
        <PageLights />
        <div className="shell relative z-10 text-center">
          <p
            aria-hidden
            className="display flex items-center justify-center gap-[0.05em] text-[clamp(9rem,36vw,27rem)] leading-[0.95]"
          >
            4
            <Record spinning className="size-[0.8em]" />4
          </p>
          <h1 className="display mt-6 text-[clamp(2.25rem,5.4vw,4.5rem)]">
            This page isn&apos;t on the bill
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg text-balance leading-8">
            The link may be old, or the address may have a typo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/" className="btn-pill btn-solid">
              Go to the home page
            </Link>
            <Link href="/#events" className="btn-pill">
              See every event
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
