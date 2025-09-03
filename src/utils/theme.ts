export const theme = {
  colors: {
    // Primary colors (calm blue for TDAH - soothing, focus-enhancing)
    primary: "#4A90E2",
    primaryLight: "#7FB8F0",
    primaryDark: "#2E6BB8",

    // Secondary colors (soft green for motivation without stimulation)
    secondary: "#2ECC71",
    secondaryLight: "#5ED99C",
    secondaryDark: "#27A35C",

    // Status colors (muted for low overwhelm, high contrast)
    success: "#2ECC71", // Soft green
    warning: "#F5A623", // Muted orange (less alarming than bright yellow)
    danger: "#E74C3C", // Soft red (avoid overstimulating bright)
    info: "#3498DB", // Calm blue

    // Neutral colors (warm grays for comfort, iOS-inspired)
    white: "#FFFFFF",
    black: "#000000",
    gray1: "#F4F6F8", // Warmer light gray
    gray2: "#E0E4E8",
    gray3: "#CBD3DB",
    gray4: "#B4BDC6",
    gray5: "#9AA5B1",
    gray6: "#7F8C9A", // Slightly warmer tone

    // Background colors (neutral, non-distracting)
    background: "#F4F6F8",
    backgroundSecondary: "#FFFFFF",
    backgroundTertiary: "#F4F6F8",
    surface: "rgba(255, 255, 255, 0.1)", // Softer opacity

    // Glass/Blur backgrounds (subtle for reduced visual noise)
    glassBackground: "rgba(255, 255, 255, 0.7)",
    glassBorder: "rgba(255, 255, 255, 0.15)",
    darkGlass: "rgba(0, 0, 0, 0.05)", // Lighter for calm
    lightGlass: "rgba(255, 255, 255, 0.05)", // Lighter for calm

    // Text colors (high contrast, dark on light for readability)
    textPrimary: "#2C3E50", // Deep blue-gray for focus
    textSecondary: "#5D6D7E",
    textTertiary: "#95A5A6",
    textQuaternary: "#BDC3C7",

    // Category colors (pastel, distinctive but calming - TDAH: easy categorization without overwhelm)
    categoryColors: {
      entertainment: "#FFB6C1", // Soft pink
      music: "#FFDAB9", // Peach
      gaming: "#AED6F1", // Light blue
      fitness: "#98FB98", // Pale green
      transport: "#B0E0E6", // Powder blue
      food: "#FFFACD", // Lemon chiffon
      education: "#DDA0DD", // Plum (muted purple)
      productivity: "#B2DFDB", // Soft teal
      other: "#D3D3D3", // Light gray
    },
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    round: 9999,
  },

  typography: {
    // iOS-like, but with slightly larger defaults for TDAH readability
    largeTitle: {
      fontSize: 36, // +2 for clarity
      fontWeight: "700" as const,
      lineHeight: 43,
    },
    title1: {
      fontSize: 30,
      fontWeight: "700" as const,
      lineHeight: 36,
    },
    title2: {
      fontSize: 24,
      fontWeight: "700" as const,
      lineHeight: 30,
    },
    title3: {
      fontSize: 21,
      fontWeight: "600" as const,
      lineHeight: 26,
    },
    headline: {
      fontSize: 18,
      fontWeight: "600" as const,
      lineHeight: 23,
    },
    body: {
      fontSize: 18,
      fontWeight: "400" as const,
      lineHeight: 23,
    },
    callout: {
      fontSize: 17,
      fontWeight: "400" as const,
      lineHeight: 22,
    },
    subhead: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 21,
    },
    footnote: {
      fontSize: 14,
      fontWeight: "400" as const,
      lineHeight: 19,
    },
    caption1: {
      fontSize: 13,
      fontWeight: "400" as const,
      lineHeight: 17,
    },
    caption2: {
      fontSize: 12,
      fontWeight: "400" as const,
      lineHeight: 15,
    },
  },

  shadows: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08, // Softer for calm
      shadowRadius: 6,
      elevation: 2,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
  },

  blur: {
    light: "rgba(255, 255, 255, 0.75)", // Slightly softer
    medium: "rgba(255, 255, 255, 0.55)",
    heavy: "rgba(255, 255, 255, 0.35)",
  },

  settings: {
    reducedMotion: false,
    useGlassmorphism: true,
  },
};

export type Theme = typeof theme;
export type ColorName = keyof typeof theme.colors;
