/**
 * Dark Geist system — Adhwan Network
 * Near-black canvas, near-white ink, mesh gradient as the only flourish.
 */

export const brand = {
  ink: "#ededed",
  body: "#a1a1a1",
  mute: "#8f8f8f",
  faint: "#666666",
  canvas: "#0a0a0a",
  canvasElevated: "#111111",
  hairlineSoft: "#161616",
  hairline: "#2e2e2e",
  primary: "#ededed",
  onPrimary: "#0a0a0a",
  link: "#0070f3",
  linkDeep: "#0761d1",
  linkSoft: "#0c2545",
  violet: "#7928ca",
  cyan: "#50e3c2",
  pink: "#ff0080",
  magenta: "#eb367f",
  error: "#ee0000",
  warning: "#f5a623",
  gradientDevelopStart: "#007cf0",
  gradientDevelopEnd: "#00dfd8",
  gradientPreviewStart: "#7928ca",
  gradientPreviewEnd: "#ff0080",
  gradientShipStart: "#ff4d4d",
  gradientShipEnd: "#f9cb28",
} as const;

export const theme = {
  background: brand.canvas,
  backgroundAlt: brand.canvasElevated,
  foreground: brand.ink,
  foregroundMuted: brand.body,
  mute: brand.mute,
  accent: brand.link,
  accentHover: brand.linkDeep,
  card: brand.canvasElevated,
  border: brand.hairline,
  backgroundDark: brand.canvas,
  backgroundDarkAlt: brand.canvasElevated,
  backgroundCream: brand.canvas,
  backgroundCreamAlt: brand.hairlineSoft,
  foregroundLight: brand.ink,
  foregroundLightMuted: brand.body,
  foregroundDark: brand.ink,
  foregroundDarkMuted: brand.body,
  borderDark: brand.hairline,
  borderCream: brand.hairline,
  accentGreen: brand.cyan,
  secondary: brand.link,
  accentMauve: brand.violet,
  overlayDark: "rgba(0,0,0,0.72)",
  overlayLight: "rgba(17,17,17,0.85)",
  cardTintDark: "rgba(17,17,17,0.92)",
} as const;

export const cssVars: Record<string, string> = {
  background: theme.background,
  "background-alt": theme.backgroundAlt,
  card: theme.card,
  "background-cream": theme.backgroundCream,
  "background-cream-alt": theme.backgroundCreamAlt,
  "card-cream": theme.card,
  foreground: theme.foreground,
  "foreground-muted": theme.foregroundMuted,
  "foreground-dark": theme.foregroundDark,
  "foreground-dark-muted": theme.foregroundDarkMuted,
  border: theme.border,
  "border-cream": theme.borderCream,
  "accent-hex": theme.accent,
  "accent-hover": theme.accentHover,
  "secondary-hex": theme.secondary,
  "accent-green": theme.accentGreen,
  "accent-mauve": theme.accentMauve,
  "overlay-dark": theme.overlayDark,
  "overlay-light": theme.overlayLight,
  "card-tint": theme.cardTintDark,
  ink: brand.ink,
  body: brand.body,
  mute: brand.mute,
  faint: brand.faint,
  canvas: brand.canvas,
  "canvas-elevated": brand.canvasElevated,
  "canvas-soft": brand.hairlineSoft,
  "hairline": brand.hairline,
  "hairline-soft": brand.hairlineSoft,
  primary: brand.primary,
  "on-primary": brand.onPrimary,
  "primary-pale": brand.linkSoft,
  "primary-active": "#ffffff",
  link: brand.link,
  "link-deep": brand.linkDeep,
  "link-soft": brand.linkSoft,
};

export function injectTheme(): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  Object.entries(cssVars).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
}
