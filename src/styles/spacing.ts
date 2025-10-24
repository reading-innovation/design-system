// Design System Spacing Tokens
// Based on Figma spacing scale

const spacing = {
  // Core spacing scale
  0: "0px",
  0.5: "2px",
  1: "4px",
  1.5: "6px",
  2: "8px",
  2.5: "10px",
  3: "12px",
  3.5: "14px",
  4: "16px",
  5: "20px",
  6: "24px",
  7: "28px",
  8: "32px",
  9: "36px",
  10: "40px",
  11: "44px",
  12: "48px",
  14: "56px",
  16: "64px",
  18: "72px",
  20: "80px",
  24: "96px",
  28: "112px",
  32: "128px",
  36: "144px",
  40: "160px",
  44: "176px",
  48: "192px",
  52: "208px",
  56: "224px",
  60: "240px",
  64: "256px",
  72: "288px",
  80: "320px",
  96: "384px",
} as const;

// Border radius tokens
const radius = {
  none: "0px",
  xs: "2px", // Subtle rounding
  sm: "4px", // Small components (badges, tags)
  md: "8px", // Default (buttons, inputs)
  lg: "12px", // Cards, panels
  xl: "16px", // Large cards
  "2xl": "20px", // Hero cards
  "3xl": "28px", // Large hero elements
  full: "9999px", // Pills, avatars

  // Component-specific radius
  button: "8px",
  input: "8px",
  card: "12px",
  modal: "16px",
  avatar: "9999px",
  badge: "4px",
} as const;

// Keep only basic sizing that might be needed for layout
const sizing = {
  // Basic width/height for compatibility
  width: {
    full: "100%",
    screen: "100vw",
  },
  height: {
    full: "100%",
    screen: "100vh",
  },
} as const;

export { spacing, radius, sizing };
export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type SizingToken =
  | keyof typeof sizing.width
  | keyof typeof sizing.height;
