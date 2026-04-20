"use client";

import { useRef, useState, useCallback } from "react";
import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerTooltip,
  MapControls,
  type MapRef,
} from "@/components/ui/map";
import { bebas, ibmPlexMono, instrumentSerif } from "@/font";
import { mapLocations, PIN_COLORS, TYPE_LABEL } from "@/utils/map-locations";
import type { MapLocation } from "@/utils/map-locations";

const CENTER: [number, number] = [83.4601, 27.6974];

// Map tiles stay neutral — only slight desaturation to blend with cream palette
const INLINE_STYLE = {
  version: 8 as const,
  glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
  sources: {
    stadia: {
      type: "raster" as const,
      tiles: [
        "https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      attribution: "© Stadia Maps © OpenMapTiles © OpenStreetMap contributors",
      maxzoom: 20,
    },
  },
  layers: [
    {
      id: "stadia-layer",
      type: "raster" as const,
      source: "stadia",
      paint: {
        "raster-saturation": -0.2 as const, // less desaturated on cream
        "raster-brightness-min": 0.06 as const,
      },
    },
  ],
};

export function LocationMapInner() {
  const mapRef = useRef<MapRef>(null);
  const [selected, setSelected] = useState<MapLocation>(mapLocations[0]);

  const handleSelect = useCallback((loc: MapLocation) => {
    setSelected(loc);
    mapRef.current?.flyTo({
      center: loc.coordinates,
      zoom: 14.5,
      duration: 900,
      essential: true,
    });
  }, []);

  return (
    <div
      className="grid border lg:grid-cols-[1fr_300px]"
      style={{ borderColor: "var(--border-cream)" }}
    >
      {/* Map */}
      <div className="h-[380px] sm:h-[460px] lg:h-[520px]">
        <Map ref={mapRef} center={CENTER} zoom={13} className="h-full w-full">
          <MapControls showZoom showCompass={false} position="bottom-right" />

          {mapLocations.map((loc) => {
            const color = PIN_COLORS[loc.type];
            const isActive = selected?.id === loc.id;
            return (
              <MapMarker
                key={loc.id}
                longitude={loc.coordinates[0]}
                latitude={loc.coordinates[1]}
                onClick={() => handleSelect(loc)}
              >
                <MarkerContent>
                  <div
                    className="cursor-pointer transition-transform duration-150"
                    style={{
                      transform: isActive ? "scale(1.3)" : "scale(1)",
                    }}
                  >
                    <svg
                      width="26"
                      height="34"
                      viewBox="0 0 26 34"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13 0C5.82 0 0 5.82 0 13c0 8.75 13 21 13 21s13-12.25 13-21C26 5.82 20.18 0 13 0z"
                        fill={color}
                        fillOpacity={isActive ? 1 : 0.7}
                      />
                      <rect
                        x="8"
                        y="8"
                        width="10"
                        height="10"
                        fill="white"
                        fillOpacity={0.9}
                      />
                    </svg>
                  </div>
                </MarkerContent>
                <MarkerTooltip>{loc.name}</MarkerTooltip>
              </MapMarker>
            );
          })}
        </Map>
      </div>

      {/* Info card — cream-alt so it steps back from the map */}
      <div
        className="flex flex-col border-t lg:border-l lg:border-t-0"
        style={{
          borderColor: "var(--border-cream)",
          background: "var(--background-cream-alt)",
        }}
      >
        {/* Pin list */}
        <div
          className="border-b"
          style={{ borderColor: "var(--border-cream)" }}
        >
          {mapLocations.map((loc) => {
            const isActive = selected?.id === loc.id;
            const color = PIN_COLORS[loc.type];
            return (
              <button
                key={loc.id}
                onClick={() => handleSelect(loc)}
                className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors"
                style={{
                  background: isActive
                    ? "var(--background-cream)"
                    : "transparent",
                  borderLeft: isActive
                    ? `2px solid ${color}`
                    : "2px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLElement).style.background =
                      "var(--background-cream)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                }}
              >
                <span
                  className="h-2 w-2 shrink-0"
                  style={{ background: color }}
                />
                <span
                  className={`${ibmPlexMono.className} flex-1 truncate text-[11px] tracking-[0.12em]`}
                  style={{
                    color: isActive
                      ? "var(--foreground-dark)"
                      : "var(--foreground-dark-muted)",
                  }}
                >
                  {loc.name}
                </span>
                <span
                  className={`${ibmPlexMono.className} shrink-0 text-[9px] tracking-[0.18em] uppercase`}
                  style={{ color }}
                >
                  {TYPE_LABEL[loc.type]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected detail */}
        <div className="flex flex-1 flex-col gap-4 p-5">
          <div>
            <p
              className={`${ibmPlexMono.className} mb-1 text-[9px] tracking-[0.28em] uppercase`}
              style={{ color: PIN_COLORS[selected.type] }}
            >
              {TYPE_LABEL[selected.type]}
            </p>
            <h3
              className={`${bebas.className} text-3xl leading-none tracking-wide`}
              style={{ color: "var(--foreground-dark)" }}
            >
              {selected.name}
            </h3>
          </div>

          {selected.address && (
            <p
              className={`${ibmPlexMono.className} text-[10px] leading-relaxed tracking-[0.12em]`}
              style={{ color: "var(--foreground-dark-muted)" }}
            >
              {selected.address}
            </p>
          )}

          {selected.date && (
            <div
              className="flex items-baseline gap-3 border-t pt-3"
              style={{ borderColor: "var(--border-cream)" }}
            >
              <span
                className={`${ibmPlexMono.className} w-10 shrink-0 text-[9px] tracking-[0.24em] uppercase`}
                style={{ color: "var(--foreground-dark-muted)" }}
              >
                Date
              </span>
              <span
                className={`${ibmPlexMono.className} text-[11px] tracking-[0.1em]`}
                style={{ color: "var(--foreground-dark)" }}
              >
                {selected.date}
              </span>
            </div>
          )}

          {selected.description && (
            <p
              className={`${instrumentSerif.className} text-[14px] leading-[1.75]`}
              style={{ color: "var(--foreground-dark-muted)" }}
            >
              {selected.description}
            </p>
          )}

          {/* Legend */}
          <div
            className="mt-auto flex flex-wrap gap-4 border-t pt-4"
            style={{ borderColor: "var(--border-cream)" }}
          >
            {(
              Object.entries(PIN_COLORS) as [MapLocation["type"], string][]
            ).map(([type, color]) => (
              <div key={type} className="flex items-center gap-1.5">
                <span className="h-2 w-2" style={{ background: color }} />
                <span
                  className={`${ibmPlexMono.className} text-[9px] tracking-[0.18em] uppercase`}
                  style={{ color: "var(--foreground-dark-muted)" }}
                >
                  {TYPE_LABEL[type]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
