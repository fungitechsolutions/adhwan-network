/**
 * site-theme.ts
 * ─────────────────────────────────────────────────────────────────
 * Single source of truth for the Adhwan Network colour palette.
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
  green: "#88C040", // energy, "live" pulse indicators
  blue: "#0870B8", // depth, secondary links
  cyan: "#20A8E0", // primary accent (most legible on light bg)
} as const;

// ── Semantic colour tokens ────────────────────────────────────────
export const theme = {
  // Surfaces
  background: "#F5F3EF", // warm off-white — never clinical
  backgroundAlt: "#EDEAE4", // slightly deeper for cards / strips
  card: "#FFFFFF", // pure white card surface

  // Text
  foreground: "#141210", // near-black for headlines
  foregroundMuted: "#6B6560", // secondary / body copy

  // Borders & dividers
  border: "#D9D5CF", // soft warm grey

  // Accents — pulled from logo palette
  accent: brand.cyan, // primary interactive accent
  accentHover: "#1A90C8", // darker cyan on hover
  accentGreen: brand.green, // live-pulse, positive states
  accentBlue: brand.blue, // secondary accent / links

  // Overlay / blur tints (used in navbar, hero ambient layers)
  overlayLight: "rgba(245,243,239,0.80)",
  cardTint: "rgba(255,255,255,0.70)",
} as const;

// ── CSS variable map ──────────────────────────────────────────────
// Keys become --key on :root; values are the raw colour strings.
export const cssVars: Record<string, string> = {
  // core
  background: theme.background,
  "background-alt": theme.backgroundAlt,
  card: theme.card,
  foreground: theme.foreground,
  "foreground-muted": theme.foregroundMuted,
  border: theme.border,

  // accents
  "accent-hex": theme.accent, // matches var(--accent-hex) used in components
  "accent-hover": theme.accentHover,
  "secondary-hex": theme.accentBlue, // matches var(--secondary-hex) used in components
  "accent-green": theme.accentGreen,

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
 * a CSS custom property, e.g. --accent-hex: #20A8E0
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
