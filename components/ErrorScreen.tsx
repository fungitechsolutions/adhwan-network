"use client";

import { Record } from "@/components/ui/Record";
import { companyInfo } from "@/utils/company-info";

/** Shown when a page breaks. Plain links, so it works even if routing doesn't. */
export function ErrorScreen({
  code,
  onRetry,
}: {
  code?: string;
  onRetry: () => void;
}) {
  return (
    <main className="flex min-h-dvh items-center overflow-hidden bg-[var(--canvas)] py-16 font-body text-[var(--ink)]">
      <div className="shell grid items-center gap-x-16 gap-y-10 md:grid-cols-[1fr_minmax(0,40%)]">
        <div>
          <h1 className="display text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.98]">
            The sound cut out
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8">
            Something broke on our side. Try again, and if it keeps happening,
            write to{" "}
            <a
              href={`mailto:${companyInfo.contactEmail}`}
              className="focus-ring font-semibold break-words underline underline-offset-4"
            >
              {companyInfo.contactEmail}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" onClick={onRetry} className="btn-pill btn-solid">
              Try again
            </button>
            {/* A full page load on purpose: it clears whatever state broke. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className="btn-pill">
              Go to the home page
            </a>
          </div>
          {code ? (
            <p className="mt-8 text-base text-[var(--body)]">
              Error code: {code}
            </p>
          ) : null}
        </div>
        <Record className="mx-auto w-[min(70vw,440px)] -rotate-[24deg] max-md:row-start-1 max-md:w-[46vw]" />
      </div>
    </main>
  );
}
