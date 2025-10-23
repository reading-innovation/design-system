// Design System Typography Tokens
// Comprehensive typography scale with semantic tokens

// Font families
const fontFamilies = {
  sans: ["var(--font-noto-sans)", "system-ui", "sans-serif"],
  "sans-kr": ["var(--font-noto-sans-kr)", "system-ui", "sans-serif"],
  mono: ["SF Mono", "Monaco", "Inconsolata", "monospace"],
} as const;

// Font weights
const fontWeights = {
  thin: 100,
  extralight: 200,
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
} as const;

// Line heights
const lineHeights = {
  none: 1,
  tight: 1.2,
  snug: 1.25,
  normal: 1.3,
  relaxed: 1.35,
  loose: 1.4,
  extra: 1.5,
} as const;

// Letter spacing
const letterSpacing = {
  tighter: "-0.032em",
  tight: "-0.028em",
  normal: "0em",
  wide: "0.025em",
  wider: "0.05em",
  widest: "0.1em",
} as const;

// Typography Scale - Complete system
const typography = {
  // Display styles (for hero sections, landing pages)
  display: {
    "2xl": {
      fontSize: "72px",
      lineHeight: "120%",
      letterSpacing: "-0.04em",
      fontWeight: fontWeights.bold,
    },
    xl: {
      fontSize: "64px",
      lineHeight: "120%",
      letterSpacing: "-0.036em",
      fontWeight: fontWeights.bold,
    },
    lg: {
      fontSize: "56px",
      lineHeight: "120%",
      letterSpacing: "-0.032em",
      fontWeight: fontWeights.bold,
    },
    md: {
      fontSize: "48px",
      lineHeight: "125%",
      letterSpacing: "-0.03em",
      fontWeight: fontWeights.bold,
    },
    sm: {
      fontSize: "40px",
      lineHeight: "125%",
      letterSpacing: "-0.028em",
      fontWeight: fontWeights.bold,
    },
  },

  // Title styles (page titles, section headers)
  title: {
    lg: {
      bold: {
        fontSize: "56px",
        lineHeight: "120%",
        letterSpacing: "-0.032em",
        fontWeight: fontWeights.bold,
      },
      medium: {
        fontSize: "56px",
        lineHeight: "120%",
        letterSpacing: "-0.032em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "56px",
        lineHeight: "120%",
        letterSpacing: "-0.032em",
        fontWeight: fontWeights.normal,
      },
    },
    "1": {
      bold: {
        fontSize: "40px",
        lineHeight: "125%",
        letterSpacing: "-0.028em",
        fontWeight: fontWeights.bold,
      },
      medium: {
        fontSize: "40px",
        lineHeight: "125%",
        letterSpacing: "-0.028em",
        fontWeight: fontWeights.medium,
      },
    },
    "2": {
      bold: {
        fontSize: "36px",
        lineHeight: "128%",
        letterSpacing: "-0.026em",
        fontWeight: fontWeights.bold,
      },
      regular: {
        fontSize: "36px",
        lineHeight: "128%",
        letterSpacing: "-0.026em",
        fontWeight: fontWeights.normal,
      },
    },
    "3": {
      bold: {
        fontSize: "32px",
        lineHeight: "130%",
        letterSpacing: "-0.023em",
        fontWeight: fontWeights.bold,
      },
      medium: {
        fontSize: "32px",
        lineHeight: "130%",
        letterSpacing: "-0.023em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "32px",
        lineHeight: "130%",
        letterSpacing: "-0.023em",
        fontWeight: fontWeights.normal,
      },
    },
  },

  // Headline styles (article headlines, component titles)
  headline: {
    "1": {
      bold: {
        fontSize: "28px",
        lineHeight: "135%",
        letterSpacing: "-0.015em",
        fontWeight: fontWeights.bold,
      },
      medium: {
        fontSize: "28px",
        lineHeight: "135%",
        letterSpacing: "-0.015em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "28px",
        lineHeight: "135%",
        letterSpacing: "-0.015em",
        fontWeight: fontWeights.normal,
      },
    },
    "2": {
      bold: {
        fontSize: "24px",
        lineHeight: "140%",
        letterSpacing: "-0.01em",
        fontWeight: fontWeights.bold,
      },
      medium: {
        fontSize: "24px",
        lineHeight: "140%",
        letterSpacing: "-0.01em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "24px",
        lineHeight: "140%",
        letterSpacing: "-0.01em",
        fontWeight: fontWeights.normal,
      },
    },
  },

  // Heading styles (sub-section headers)
  heading: {
    "1": {
      bold: {
        fontSize: "20px",
        lineHeight: "140%",
        letterSpacing: "-0.008em",
        fontWeight: fontWeights.bold,
      },
      medium: {
        fontSize: "20px",
        lineHeight: "140%",
        letterSpacing: "-0.008em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "20px",
        lineHeight: "140%",
        letterSpacing: "-0.008em",
        fontWeight: fontWeights.normal,
      },
    },
    "2": {
      bold: {
        fontSize: "18px",
        lineHeight: "140%",
        letterSpacing: "-0.004em",
        fontWeight: fontWeights.bold,
      },
      medium: {
        fontSize: "18px",
        lineHeight: "140%",
        letterSpacing: "-0.004em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "18px",
        lineHeight: "140%",
        letterSpacing: "-0.004em",
        fontWeight: fontWeights.normal,
      },
    },
  },

  // Body text styles (paragraphs, general content)
  body: {
    "1": {
      bold: {
        fontSize: "16px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.bold,
      },
      semibold: {
        fontSize: "16px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.semibold,
      },
      medium: {
        fontSize: "16px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "16px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.normal,
      },
    },
    "2": {
      bold: {
        fontSize: "14px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.bold,
      },
      semibold: {
        fontSize: "14px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.semibold,
      },
      medium: {
        fontSize: "14px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.medium,
      },
      regular: {
        fontSize: "14px",
        lineHeight: "140%",
        letterSpacing: "0em",
        fontWeight: fontWeights.normal,
      },
    },
  },

  // Caption styles (small text, metadata)
  caption: {
    bold: {
      fontSize: "12px",
      lineHeight: "133%",
      letterSpacing: "0.025em",
      fontWeight: fontWeights.bold,
    },
    medium: {
      fontSize: "12px",
      lineHeight: "133%",
      letterSpacing: "0.025em",
      fontWeight: fontWeights.medium,
    },
    regular: {
      fontSize: "12px",
      lineHeight: "133%",
      letterSpacing: "0.025em",
      fontWeight: fontWeights.normal,
    },
  },

  // Overline styles (small caps, labels)
  overline: {
    bold: {
      fontSize: "10px",
      lineHeight: "140%",
      letterSpacing: "0.15em",
      fontWeight: fontWeights.bold,
      textTransform: "uppercase" as const,
    },
    medium: {
      fontSize: "10px",
      lineHeight: "140%",
      letterSpacing: "0.15em",
      fontWeight: fontWeights.medium,
      textTransform: "uppercase" as const,
    },
  },

  // Button text styles
  button: {
    lg: {
      fontSize: "18px",
      lineHeight: "140%",
      letterSpacing: "-0.004em",
      fontWeight: fontWeights.medium,
    },
    md: {
      fontSize: "16px",
      lineHeight: "140%",
      letterSpacing: "0em",
      fontWeight: fontWeights.medium,
    },
    sm: {
      fontSize: "14px",
      lineHeight: "140%",
      letterSpacing: "0em",
      fontWeight: fontWeights.medium,
    },
    xs: {
      fontSize: "12px",
      lineHeight: "133%",
      letterSpacing: "0.025em",
      fontWeight: fontWeights.medium,
    },
  },

  // Input text styles
  input: {
    lg: {
      fontSize: "16px",
      lineHeight: "140%",
      letterSpacing: "0em",
      fontWeight: fontWeights.normal,
    },
    md: {
      fontSize: "14px",
      lineHeight: "140%",
      letterSpacing: "0em",
      fontWeight: fontWeights.normal,
    },
    sm: {
      fontSize: "12px",
      lineHeight: "133%",
      letterSpacing: "0.025em",
      fontWeight: fontWeights.normal,
    },
  },
} as const;

// Semantic typography tokens for common UI patterns
const semanticTypography = {
  // Navigation
  nav: {
    primary: typography.body["1"].medium,
    secondary: typography.body["2"].regular,
  },

  // Forms
  label: typography.body["2"].medium,
  placeholder: typography.body["2"].regular,
  error: typography.caption.regular,
  helper: typography.caption.regular,

  // Cards
  cardTitle: typography.heading["1"].bold,
  cardSubtitle: typography.body["2"].medium,
  cardBody: typography.body["2"].regular,

  // Lists
  listTitle: typography.body["1"].semibold,
  listItem: typography.body["2"].regular,
  listMeta: typography.caption.regular,

  // Buttons
  buttonPrimary: typography.button.md,
  buttonSecondary: typography.button.md,
  buttonText: typography.button.md,

  // Table
  tableHeader: typography.body["2"].semibold,
  tableCell: typography.body["2"].regular,
  tableMeta: typography.caption.regular,

  // Toast/Alert
  alertTitle: typography.body["1"].semibold,
  alertBody: typography.body["2"].regular,

  // Badge/Tag
  badge: typography.caption.medium,
  tag: typography.caption.regular,
} as const;

export {
  fontFamilies,
  fontWeights,
  lineHeights,
  letterSpacing,
  typography,
  semanticTypography,
};

export type TypographyScale = typeof typography;
export type SemanticTypography = typeof semanticTypography;
