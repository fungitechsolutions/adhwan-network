/**
 * site-theme.ts
 * ─────────────────────────────────────────────────────────────────
 * Single source of truth for the Adhwan Network colour palette.
 *
 * Palette sourced from: Event Exploration poster (uploaded Apr 2026)
 *  — bold orange-red, warm cream, forest green, sage, dusty mauve
 *
 * HOW TO USE
 *  • Tailwind / inline styles  → import the `theme` object
 *  • CSS custom properties     → call injectTheme() once in your
 *                                root layout (or _app.tsx), which
 *                                writes all tokens to :root so every
 *                                component can reference var(--token).
 *
 * HOW TO CHANGE THE THEME
 *  Edit the values below — everything else picks up the change
 *  automatically.  No need to touch individual components.
 * ─────────────────────────────────────────────────────────────────
 */

// ── Logo brand colours ────────────────────────────────────────────
export const brand = {
  orange: "#E8552A", // dominant accent — bold, energetic
  green: "#2D4A3E", // deep forest green — depth, trust
  sage: "#6B9E6B", // medium sage — secondary highlights
  mauve: "#7D6B8A", // dusty mauve/purple — creative contrast
  grey: "#A8A89A", // warm grey — neutral / muted UI
} as const;

// ── Semantic colour tokens ────────────────────────────────────────
export const theme = {
  // Surfaces
  background: "#E8E0D0", // warm cream — poster's main canvas
  backgroundAlt: "#DDD6C4", // slightly deeper for cards / strips
  card: "#F2EDE3", // soft warm white for card surfaces

  // Text
  foreground: "#1A1A1A", // near-black for headlines (poster ink)
  foregroundMuted: "#5A5248", // warm mid-tone for body copy

  // Borders & dividers
  border: "#C8C0B0", // muted warm taupe

  // Accents — pulled from poster palette
  accent: brand.orange, // primary interactive accent
  accentHover: "#C43E18", // darker orange on hover
  accentGreen: brand.sage, // positive states, live pulse
  accentBlue: brand.green, // deep green — secondary links / depth
  accentMauve: brand.mauve, // creative / tag highlights

  // Overlay / blur tints
  overlayLight: "rgba(232,224,208,0.80)",
  cardTint: "rgba(242,237,227,0.70)",
} as const;

// ── CSS variable map ──────────────────────────────────────────────
export const cssVars: Record<string, string> = {
  // core
  background: theme.background,
  "background-alt": theme.backgroundAlt,
  card: theme.card,
  foreground: theme.foreground,
  "foreground-muted": theme.foregroundMuted,
  border: theme.border,

  // accents
  "accent-hex": theme.accent,
  "accent-hover": theme.accentHover,
  "secondary-hex": theme.accentBlue,
  "accent-green": theme.accentGreen,
  "accent-mauve": theme.accentMauve,

  // alias tokens components reference today
  "overlay-light": theme.overlayLight,
  "card-tint": theme.cardTint,
};

/**
 * injectTheme()
 * Call once in your root layout / _app.tsx:
 *
 *   import { injectTheme } from "@/constants/site-theme";
 *   injectTheme();            // or call inside a useEffect
 *
 * Writes every token in cssVars to document.documentElement as
 * a CSS custom property, e.g. --accent-hex: #E8552A
 */
export function injectTheme(): void {
  if (typeof document === "undefined") return; // SSR guard
  const root = document.documentElement;
  Object.entries(cssVars).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
}

/**
 * getCssVarBlock()
 * Returns a plain string of CSS custom-property declarations
 * you can paste into globals.css inside :root { … }
 *
 * Usage:  console.log(getCssVarBlock())
 */
export function getCssVarBlock(): string {
  return (
    ":root {\n" +
    Object.entries(cssVars)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join("\n") +
    "\n}"
  );
}
