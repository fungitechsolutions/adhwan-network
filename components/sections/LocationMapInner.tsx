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
import { mapLocations, PIN_COLORS, TYPE_LABEL } from "@/utils/map-locations";
import type { MapLocation } from "@/utils/map-locations";

const CENTER: [number, number] = [83.4601, 27.6974];

/** Carto dark raster — free, CORS-open, no API key. */
const DARK_STYLE = {
  version: 8 as const,
  sources: {
    carto: {
      type: "raster" as const,
      tiles: [
        "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
        "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
        "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
      ],
      tileSize: 256,
      attribution: "© CARTO © OpenStreetMap contributors",
      maxzoom: 20,
    },
  },
  layers: [
    {
      id: "carto-dark",
      type: "raster" as const,
      source: "carto",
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
    <div className="grid border-[var(--hairline)] lg:grid-cols-[1fr_300px]">
      <div className="h-[380px] sm:h-[460px] lg:h-[520px]">
        <Map
          ref={mapRef}
          center={CENTER}
          zoom={13}
          className="h-full w-full"
          theme="dark"
          styles={{ dark: DARK_STYLE, light: DARK_STYLE }}
        >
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

      <div className="flex flex-col border-t border-[var(--hairline)] bg-[var(--canvas-elevated)] lg:border-t-0 lg:border-l">
        <div className="border-b border-[var(--hairline)]">
          {mapLocations.map((loc) => {
            const isActive = selected?.id === loc.id;
            const color = PIN_COLORS[loc.type];
            return (
              <button
                key={loc.id}
                onClick={() => handleSelect(loc)}
                className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors"
                style={{
                  background: isActive ? "var(--canvas)" : "transparent",
                  borderLeft: isActive
                    ? `2px solid ${color}`
                    : "2px solid transparent",
                }}
              >
                <span
                  className="size-2 shrink-0 rounded-full"
                  style={{ background: color }}
                />
                <span
                  className={`flex-1 truncate font-mono text-[11px] ${
                    isActive ? "text-[var(--ink)]" : "text-[var(--body)]"
                  }`}
                >
                  {loc.name}
                </span>
                <span
                  className="shrink-0 font-mono text-[10px] uppercase tracking-wide"
                  style={{ color }}
                >
                  {TYPE_LABEL[loc.type]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col gap-4 p-5">
          <div>
            <p
              className="mb-1 font-mono text-[11px] uppercase tracking-wide"
              style={{ color: PIN_COLORS[selected.type] }}
            >
              {TYPE_LABEL[selected.type]}
            </p>
            <h3 className="text-2xl font-semibold tracking-[-0.4px] text-[var(--ink)]">
              {selected.name}
            </h3>
          </div>

          {selected.address && (
            <p className="font-mono text-[11px] leading-relaxed text-[var(--body)]">
              {selected.address}
            </p>
          )}

          {selected.date && (
            <div className="flex items-baseline gap-3 border-t border-[var(--hairline)] pt-3">
              <span className="w-10 shrink-0 font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]">
                Date
              </span>
              <span className="font-mono text-[11px] text-[var(--ink)]">
                {selected.date}
              </span>
            </div>
          )}

          {selected.description && (
            <p className="text-sm leading-5 text-[var(--body)]">
              {selected.description}
            </p>
          )}

          <div className="mt-auto flex flex-wrap gap-4 border-t border-[var(--hairline)] pt-4">
            {(
              Object.entries(PIN_COLORS) as [MapLocation["type"], string][]
            ).map(([type, color]) => (
              <div key={type} className="flex items-center gap-1.5">
                <span
                  className="size-2 rounded-full"
                  style={{ background: color }}
                />
                <span className="font-mono text-[10px] uppercase tracking-wide text-[var(--mute)]">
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
