export const theme = {
  colors: {
    // Primary colors (iOS-like)
    primary: "#007AFF",
    primaryLight: "#5AC8FA",
    primaryDark: "#0051D5",

    // Secondary colors
    secondary: "#34C759",
    secondaryLight: "#64D68A",
    secondaryDark: "#248A3D",

    // Status colors (high contrast for ADHD)
    success: "#34C759",
    warning: "#FF9500",
    danger: "#FF3B30",
    info: "#5AC8FA",

    // Neutral colors (iOS System)
    white: "#FFFFFF",
    black: "#000000",
    gray1: "#F2F2F7", // iOS systemGray6
    gray2: "#E5E5EA", // iOS systemGray5
    gray3: "#D1D1D6", // iOS systemGray4
    gray4: "#C7C7CC", // iOS systemGray3
    gray5: "#AEAEB2", // iOS systemGray2
    gray6: "#8E8E93", // iOS systemGray

    // Background colors
    background: "#F2F2F7",
    backgroundSecondary: "#FFFFFF",
    backgroundTertiary: "#F2F2F7",
    surface: "rgba(255, 255, 255, 0.08)",

    // Glass/Blur backgrounds
    glassBackground: "rgba(255, 255, 255, 0.8)",
    glassBorder: "rgba(255, 255, 255, 0.2)",
    darkGlass: "rgba(0, 0, 0, 0.1)",

    // Text colors
    textPrimary: "#000000",
    textSecondary: "#3C3C43",
    textTertiary: "#8E8E93",
    textQuaternary: "#C7C7CC",

    // Category colors (vibrant and distinctive)
    categoryColors: {
      entertainment: "#FF6B6B", // Red
      music: "#FF8E53", // Orange
      gaming: "#4ECDC4", // Teal
      fitness: "#45B7D1", // Blue
      transport: "#96CEB4", // Green
      food: "#FFEAA7", // Yellow
      education: "#DDA0DD", // Purple
      productivity: "#98D8C8", // Mint
      other: "#8E8E93", // Gray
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
    // iOS-like typography
    largeTitle: {
      fontSize: 34,
      fontWeight: "700" as const,
      lineHeight: 41,
    },
    title1: {
      fontSize: 28,
      fontWeight: "700" as const,
      lineHeight: 34,
    },
    title2: {
      fontSize: 22,
      fontWeight: "700" as const,
      lineHeight: 28,
    },
    title3: {
      fontSize: 20,
      fontWeight: "600" as const,
      lineHeight: 25,
    },
    headline: {
      fontSize: 17,
      fontWeight: "600" as const,
      lineHeight: 22,
    },
    body: {
      fontSize: 17,
      fontWeight: "400" as const,
      lineHeight: 22,
    },
    callout: {
      fontSize: 16,
      fontWeight: "400" as const,
      lineHeight: 21,
    },
    subhead: {
      fontSize: 15,
      fontWeight: "400" as const,
      lineHeight: 20,
    },
    footnote: {
      fontSize: 13,
      fontWeight: "400" as const,
      lineHeight: 18,
    },
    caption1: {
      fontSize: 12,
      fontWeight: "400" as const,
      lineHeight: 16,
    },
    caption2: {
      fontSize: 11,
      fontWeight: "400" as const,
      lineHeight: 13,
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
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 3,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 5,
    },
  },

  blur: {
    light: "rgba(255, 255, 255, 0.8)",
    medium: "rgba(255, 255, 255, 0.6)",
    heavy: "rgba(255, 255, 255, 0.4)",
  },
} as const;

export type Theme = typeof theme;
export type ColorName = keyof typeof theme.colors;
