"use client";
// Dynamically imported — never SSR'd, kills the hydration mismatch entirely

import dynamic from "next/dynamic";

export const MapClientOnly = dynamic(
  () =>
    import("@/components/sections/LocationMapInner").then(
      (m) => m.LocationMapInner,
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-full w-full items-center justify-center"
        style={{ background: "var(--background-alt)" }}
      >
        <p
          style={{
            fontFamily: "monospace",
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--foreground-muted)",
          }}
        >
          Loading map…
        </p>
      </div>
    ),
  },
);
