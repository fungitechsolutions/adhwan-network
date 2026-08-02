"use client";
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
        className="flex h-[380px] items-center justify-center border"
        style={{
          background: "var(--background)",
          borderColor: "var(--border)",
        }}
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
