// 🎨 THEME ROTATION (code-level only)
// The site auto-rotates through these themes in order, starting with the first.
// Change the array order or ROTATION_INTERVAL_MS to customize.
export type ThemeName = "midnight" | "rose" | "ocean" | "forest" | "sunset";

export const THEME_ROTATION: ThemeName[] = [
  "midnight",
  "rose",
  "ocean",
  "forest",
  "sunset",
];

// Rotate every 30 minutes
export const ROTATION_INTERVAL_MS = 30 * 60 * 1000;
