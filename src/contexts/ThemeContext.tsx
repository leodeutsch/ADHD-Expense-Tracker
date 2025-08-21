import React, { createContext, useMemo } from "react";
import { Appearance } from "react-native";
import { useSettingsStore } from "../store/settingsStore";
import { theme as defaultTheme } from "../utils/theme";

type ExtendedTheme = typeof defaultTheme & {
  reducedMotion: boolean;
  // Add more extended properties here if needed for future expansions (e.g., useGlassmorphism)
};

export const ThemeContext = createContext<ExtendedTheme>({
  ...defaultTheme,
  reducedMotion: false,
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { settings } = useSettingsStore();

  const dynamicTheme = useMemo<ExtendedTheme>(() => {
    // Deep copy the base theme to allow safe overrides without mutating the original (prevents TS readonly errors and ensures immutability)
    const newTheme: typeof defaultTheme = {
      ...defaultTheme,
      colors: {
        ...defaultTheme.colors,
        categoryColors: { ...defaultTheme.colors.categoryColors },
      }, // Deep copy colors and nested categoryColors
      typography: Object.fromEntries(
        Object.entries(defaultTheme.typography).map(([key, value]) => [
          key,
          { ...value },
        ])
      ) as typeof defaultTheme.typography, // Deep copy typography for fontSize overrides
      spacing: { ...defaultTheme.spacing }, // Spacing remains unchanged but copied for consistency
      borderRadius: { ...defaultTheme.borderRadius },
      shadows: {
        sm: { ...defaultTheme.shadows.sm },
        md: { ...defaultTheme.shadows.md },
        lg: { ...defaultTheme.shadows.lg },
      }, // Deep copy shadows for potential overrides
      blur: { ...defaultTheme.blur }, // Copy blur for dark mode adjustments
    };

    const systemScheme = Appearance.getColorScheme();
    const isDark =
      settings.theme === "dark" ||
      (settings.theme === "system" && systemScheme === "dark");
    if (isDark) {
      // Comprehensive dark mode overrides: TDAH-friendly with muted tones to reduce eye strain and visual overload
      // Neutral/background: Soft dark grays for calm, non-distracting base
      newTheme.colors.background = "#1A1D21";
      newTheme.colors.backgroundSecondary = "#24272B";
      newTheme.colors.backgroundTertiary = "#1A1D21";
      newTheme.colors.surface = "rgba(0, 0, 0, 0.3)"; // Darker surface for depth

      // Text: High contrast but soft (light grays to avoid glare)
      newTheme.colors.textPrimary = "#E0E0E0";
      newTheme.colors.textSecondary = "#A0A0A0";
      newTheme.colors.textTertiary = "#808080";
      newTheme.colors.textQuaternary = "#606060";

      // Primary/secondary: Keep customizable but desaturate slightly for calm
      newTheme.colors.primary = settings.primaryColor || "#3A7CC8"; // Darker variant of calm blue
      newTheme.colors.primaryLight = "#5A9AE6";
      newTheme.colors.primaryDark = "#205896";
      newTheme.colors.secondary = "#229954";
      newTheme.colors.secondaryLight = "#4AB77A";
      newTheme.colors.secondaryDark = "#197A3E";

      // Status: Muted versions to avoid alarming brightness in dark mode
      newTheme.colors.success = "#229954";
      newTheme.colors.warning = "#D9820E";
      newTheme.colors.danger = "#C0392B";
      newTheme.colors.info = "#2980B9";

      // Grays: Warmer dark grays for comfort
      newTheme.colors.gray1 = "#2C3034";
      newTheme.colors.gray2 = "#3A3E42";
      newTheme.colors.gray3 = "#484C50";
      newTheme.colors.gray4 = "#565A5E";
      newTheme.colors.gray5 = "#64686C";
      newTheme.colors.gray6 = "#72767A";

      // Category colors: Darker, muted pastels for easy distinction without overstimulation
      newTheme.colors.categoryColors = {
        entertainment: "#D988A0", // Muted pink
        music: "#E6B98A", // Dark peach
        gaming: "#8BB8E0", // Muted light blue
        fitness: "#7ED87E", // Dark pale green
        transport: "#8EBDD3", // Muted powder blue
        food: "#E6D18A", // Dark lemon
        education: "#B57AB5", // Muted plum
        productivity: "#8EBDD3", // Dark soft teal
        other: "#A0A0A0", // Muted gray
      };

      // Glass/blur: Darker for better contrast in dark mode
      newTheme.colors.glassBackground = "rgba(0, 0, 0, 0.6)";
      newTheme.colors.glassBorder = "rgba(255, 255, 255, 0.1)";
      newTheme.colors.darkGlass = "rgba(0, 0, 0, 0.4)";
      newTheme.blur.light = "rgba(0, 0, 0, 0.75)";
      newTheme.blur.medium = "rgba(0, 0, 0, 0.55)";
      newTheme.blur.heavy = "rgba(0, 0, 0, 0.35)";

      // Shadows: Softer opacity in dark mode for subtle depth
      Object.values(newTheme.shadows).forEach((shadow) => {
        shadow.shadowOpacity *= 0.8; // Reduce intensity
        shadow.shadowColor = "#000000"; // Keep black but softer
      });
    } else {
      // Light mode overrides if needed (e.g., for custom primary)
      newTheme.colors.primary =
        settings.primaryColor || defaultTheme.colors.primary;
    }

    // Global overrides regardless of mode
    const fontScale =
      settings.fontSize === "small"
        ? 0.9
        : settings.fontSize === "large"
        ? 1.2
        : 1;
    Object.values(newTheme.typography).forEach((style) => {
      if (style.fontSize) style.fontSize *= fontScale; // Apply scaling to all typography styles
    });

    const extendedTheme: ExtendedTheme = {
      ...newTheme,
      reducedMotion: settings.reducedMotion,
    };

    return extendedTheme;
  }, [
    settings.theme,
    settings.primaryColor,
    settings.fontSize,
    settings.reducedMotion,
  ]);

  return (
    <ThemeContext.Provider value={dynamicTheme}>
      {children}
    </ThemeContext.Provider>
  );
};
