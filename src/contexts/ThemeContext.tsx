import React, { createContext, useContext, useMemo } from "react";
import { Appearance } from "react-native";
import { useSettingsStore } from "../store/settingsStore";
import { theme as defaultTheme } from "../utils/theme";

// Helpers for generating Material 3-like variants (tint/shade based on primary)
// No external libs: Pure JS for lightness (TDAH: Keep app light, no deps)
const lighten = (color: string, amount: number) => {
  let [r, g, b] = color.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  r = Math.min(255, r + (255 - r) * amount);
  g = Math.min(255, g + (255 - g) * amount);
  b = Math.min(255, b + (255 - b) * amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
};

const darken = (color: string, amount: number) => {
  let [r, g, b] = color.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  r = Math.max(0, r * (1 - amount));
  g = Math.max(0, g * (1 - amount));
  b = Math.max(0, b * (1 - amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
};

// Desaturate for TDAH calm (reduce saturation by amount)
const desaturate = (color: string, amount: number) => {
  let [r, g, b] = color.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  const gray = r * 0.3 + g * 0.59 + b * 0.11; // Grayscale formula
  r = gray + (r - gray) * (1 - amount);
  g = gray + (g - gray) * (1 - amount);
  b = gray + (b - gray) * (1 - amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
};

type ExtendedTheme = typeof defaultTheme & {
  reducedMotion: boolean;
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
    // Deep copy base theme
    const newTheme: typeof defaultTheme = {
      ...defaultTheme,
      colors: {
        ...defaultTheme.colors,
        categoryColors: { ...defaultTheme.colors.categoryColors },
      },
      typography: Object.fromEntries(
        Object.entries(defaultTheme.typography).map(([key, value]) => [
          key,
          { ...value },
        ])
      ) as typeof defaultTheme.typography,
      spacing: { ...defaultTheme.spacing },
      borderRadius: { ...defaultTheme.borderRadius },
      shadows: {
        sm: { ...defaultTheme.shadows.sm },
        md: { ...defaultTheme.shadows.md },
        lg: { ...defaultTheme.shadows.lg },
      },
      blur: { ...defaultTheme.blur },
    };

    // Material 3-like: Generate variants based on primaryColor (tint/shade for light/dark, desaturate for TDAH calm)
    const basePrimary = settings.primaryColor || defaultTheme.colors.primary;
    const mutedPrimary = desaturate(basePrimary, 0.2); // Mute 20% for calm

    newTheme.colors.primary = mutedPrimary;
    newTheme.colors.primaryLight = lighten(mutedPrimary, 0.3); // Lighter tint
    newTheme.colors.primaryDark = darken(mutedPrimary, 0.3); // Darker shade

    // Secondary: Complementary to primary (ex.: shift hue, mute)
    const secondaryBase = lighten(darken(basePrimary, 0.2), 0.1); // Example complementary logic; adjust hue if needed
    newTheme.colors.secondary = desaturate(secondaryBase, 0.3);
    newTheme.colors.secondaryLight = lighten(newTheme.colors.secondary, 0.3);
    newTheme.colors.secondaryDark = darken(newTheme.colors.secondary, 0.3);

    // Status colors: Use proper semantic colors (desaturated for TDAH calm but maintaining meaning)
    newTheme.colors.success = desaturate("#4CAF50", 0.2); // Muted green
    newTheme.colors.warning = desaturate("#FF9800", 0.2); // Muted orange/amber
    newTheme.colors.danger = desaturate("#F44336", 0.2); // Muted red
    newTheme.colors.info = desaturate(mutedPrimary, 0.2); // Muted blue

    // Category colors: Generate from primary (tint with different amounts for distinction, muted for TDAH)
    const categoryTints = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]; // Different lightness levels
    Object.keys(newTheme.colors.categoryColors).forEach((key, index) => {
      newTheme.colors.categoryColors[
        key as keyof typeof newTheme.colors.categoryColors
      ] = lighten(
        desaturate(basePrimary, 0.3),
        categoryTints[index % categoryTints.length]
      );
    });

    const systemScheme = Appearance.getColorScheme();
    const isDark =
      settings.theme === "dark" ||
      (settings.theme === "system" && systemScheme === "dark");

    if (isDark) {
      // Dark mode color palette
      newTheme.colors.background = "#121212";
      newTheme.colors.backgroundSecondary = "#1E1E1E";
      newTheme.colors.surface = "#2A2A2A";
      // newTheme.colors.surfaceSecondary = "#3A3A3A";
      newTheme.colors.glassBackground = "#2A2A2A";
      newTheme.colors.glassBorder = "#404040";

      // Text colors for dark mode
      newTheme.colors.textPrimary = "#FFFFFF";
      newTheme.colors.textSecondary = "#B3B3B3";
      newTheme.colors.textTertiary = "#808080";

      // Borders and dividers
      // newTheme.colors.border = "#404040";
      // newTheme.colors.divider = "#333333";

      // Grays for dark mode
      newTheme.colors.gray1 = "#F5F5F5";
      newTheme.colors.gray2 = "#E0E0E0";
      newTheme.colors.gray3 = "#BDBDBD";
      newTheme.colors.gray4 = "#9E9E9E";
      newTheme.colors.gray5 = "#757575";
      newTheme.colors.gray6 = "#616161";

      // Darker primary for dark mode
      newTheme.colors.primary = darken(mutedPrimary, 0.1);
      newTheme.colors.primaryLight = lighten(newTheme.colors.primary, 0.2);
      newTheme.colors.primaryDark = darken(newTheme.colors.primary, 0.3);

      // Dark mode status colors
      newTheme.colors.success = darken(desaturate("#4CAF50", 0.2), 0.2);
      newTheme.colors.warning = darken(desaturate("#FF9800", 0.2), 0.1);
      newTheme.colors.danger = darken(desaturate("#F44336", 0.2), 0.1);
      newTheme.colors.info = darken(desaturate(mutedPrimary, 0.2), 0.1);

      // Dark mode shadows
      newTheme.shadows.sm.shadowColor = "#000000";
      newTheme.shadows.md.shadowColor = "#000000";
      newTheme.shadows.lg.shadowColor = "#000000";
    } else {
      // Light mode color palette
      newTheme.colors.background = "#FFFFFF";
      newTheme.colors.backgroundSecondary = "#F8F9FA";
      newTheme.colors.surface = "#FFFFFF";
      // newTheme.colors.surfaceSecondary = "#F5F5F5";
      newTheme.colors.glassBackground = "#FFFFFF";
      newTheme.colors.glassBorder = "#E0E0E0";

      // Text colors for light mode
      newTheme.colors.textPrimary = "#1A1A1A";
      newTheme.colors.textSecondary = "#666666";
      newTheme.colors.textTertiary = "#999999";

      // Borders and dividers
      // newTheme.colors.border = "#E0E0E0";
      // newTheme.colors.divider = "#F0F0F0";

      // Grays for light mode
      newTheme.colors.gray1 = "#F5F5F5";
      newTheme.colors.gray2 = "#E0E0E0";
      newTheme.colors.gray3 = "#BDBDBD";
      newTheme.colors.gray4 = "#9E9E9E";
      newTheme.colors.gray5 = "#757575";
      newTheme.colors.gray6 = "#616161";

      // Light mode shadows
      newTheme.shadows.sm.shadowColor = "#000000";
      newTheme.shadows.md.shadowColor = "#000000";
      newTheme.shadows.lg.shadowColor = "#000000";
    }

    // Font scaling (independent)
    const fontScale =
      settings.fontSize === "small"
        ? 0.9
        : settings.fontSize === "large"
        ? 1.2
        : 1;
    Object.values(newTheme.typography).forEach((style) => {
      if (style.fontSize) style.fontSize *= fontScale;
    });

    const extendedTheme: ExtendedTheme = {
      ...newTheme,
      reducedMotion: settings.reducedMotion,
    };

    return extendedTheme;
  }, [
    settings.theme,
    settings.primaryColor, // Dependência principal para re-gerar palette
    settings.fontSize,
    settings.reducedMotion,
  ]);

  return (
    <ThemeContext.Provider value={dynamicTheme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
