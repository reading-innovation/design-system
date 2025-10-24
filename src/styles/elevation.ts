// Design System Elevation Tokens
// Based on Figma shadow tokens

const elevation = {
  // Figma shadow tokens - exact values from design system
  "shadow-raised": "0px 1px 2px 0px rgba(9, 30, 66, 0.3)",
  "shadow-overlay": "0px 2px 12px 0px rgba(9, 30, 66, 0.15)",
  "shadow-highlight": "0px 0px 15px 0px rgba(70, 189, 246, 0.2)",
} as const;

export { elevation };
export type ElevationLevel = keyof typeof elevation;
