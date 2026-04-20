/**
 * site-theme.ts
 * ─────────────────────────────────────────────────────────────────
 * Adhwan Network — Heavy theme
 *
 * Strategy: triadic contrast — three tiers of weight
 *   Tier 1 (dark):  #120E06 / #1E1810  — hero, navbar, timeline, footer
 *   Tier 2 (cream): #D6CBB8 / #C9BBA5  — about, shows, artists (client image)
 *   Tier 3 (accents): orange, forest green, sage, mauve
 *
 * Sections alternate dark ↔ cream so every section feels distinct
 * and the page has real visual weight rather than one flat mid-tone.
 *
 * HOW TO CHANGE THE THEME
 *  Edit values below — components reference CSS vars, nothing else
 *  needs touching.
 * ─────────────────────────────────────────────────────────────────
 */

// ── Brand / accent colours (from client palette image) ────────────
export const brand = {
  orange: "#E8552A", // dominant accent — bold, energetic
  green: "#2D4A3E", // deep forest green — depth, trust
  sage: "#6B9E6B", // medium sage — live pulse, positive states
  mauve: "#7D6B8A", // dusty mauve — tags, badges, category pills
  cream: "#D6CBB8", // warm cream — light section base
} as const;

// ── Semantic colour tokens ────────────────────────────────────────
export const theme = {
  // Dark tier (Tier 1) — heavy sections: hero, navbar, timeline, footer
  backgroundDark: "#120E06",
  backgroundDarkAlt: "#1E1810",
  cardDark: "#2A2014",

  // Cream tier (Tier 2) — editorial sections: about, shows, artists
  backgroundCream: "#D6CBB8",
  backgroundCreamAlt: "#C9BBA5",
  cardCream: "#E8DFD0",

  // Text on dark backgrounds
  foregroundLight: "#F0EAD8",
  foregroundLightMuted: "#A89878",

  // Text on cream backgrounds
  foregroundDark: "#1A1208",
  foregroundDarkMuted: "#5A5248",

  // Borders
  borderDark: "#2E2820",
  borderCream: "#C0B4A0",

  // Accents
  accent: brand.orange,
  accentHover: "#C43E18",
  accentGreen: brand.sage,
  secondary: brand.green,
  accentMauve: brand.mauve,

  // Overlays
  overlayDark: "rgba(18,14,6,0.85)",
  overlayLight: "rgba(214,203,184,0.80)",
  cardTintDark: "rgba(42,32,20,0.75)",
} as const;

// ── CSS variable map ──────────────────────────────────────────────
//
// COMPONENT TOKEN GUIDE
// ─────────────────────
// Dark sections  → bg: var(--background) / var(--background-alt)
//                  text: var(--foreground) / var(--foreground-muted)
//                  border: var(--border)
//
// Cream sections → bg: var(--background-cream) / var(--background-cream-alt)
//                  text: var(--foreground-dark) / var(--foreground-dark-muted)
//                  border: var(--border-cream)
//
// Accents (universal):
//   var(--accent-hex)    orange  — CTAs, eyebrows, active states
//   var(--secondary-hex) green   — stat numbers, secondary links
//   var(--accent-green)  sage    — live pulse dot only
//   var(--accent-mauve)  mauve   — tags, badges
//
export const cssVars: Record<string, string> = {
  // Dark tier
  background: theme.backgroundDark,
  "background-alt": theme.backgroundDarkAlt,
  card: theme.cardDark,

  // Cream tier
  "background-cream": theme.backgroundCream,
  "background-cream-alt": theme.backgroundCreamAlt,
  "card-cream": theme.cardCream,

  // Text — dark sections
  foreground: theme.foregroundLight,
  "foreground-muted": theme.foregroundLightMuted,

  // Text — cream sections
  "foreground-dark": theme.foregroundDark,
  "foreground-dark-muted": theme.foregroundDarkMuted,

  // Borders
  border: theme.borderDark,
  "border-cream": theme.borderCream,

  // Accents
  "accent-hex": theme.accent,
  "accent-hover": theme.accentHover,
  "secondary-hex": theme.secondary,
  "accent-green": theme.accentGreen,
  "accent-mauve": theme.accentMauve,

  // Overlays
  "overlay-dark": theme.overlayDark,
  "overlay-light": theme.overlayLight,
  "card-tint": theme.cardTintDark,
};

export function injectTheme(): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  Object.entries(cssVars).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
}

export function getCssVarBlock(): string {
  return (
    ":root {\n" +
    Object.entries(cssVars)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join("\n") +
    "\n}"
  );
}
