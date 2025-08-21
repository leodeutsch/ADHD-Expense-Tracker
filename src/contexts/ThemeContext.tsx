import React, { createContext, useContext, useMemo } from "react";
import { Appearance } from "react-native";
import { useSettingsStore } from "../store/settingsStore";
import { theme as defaultTheme } from "../utils/theme";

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
    const newTheme: typeof defaultTheme = {
      ...defaultTheme,
      colors: { ...defaultTheme.colors },
      typography: Object.fromEntries(
        Object.entries(defaultTheme.typography).map(([key, value]) => [
          key,
          { ...value },
        ])
      ) as typeof defaultTheme.typography,
      spacing: { ...defaultTheme.spacing },
      borderRadius: { ...defaultTheme.borderRadius },
      shadows: { ...defaultTheme.shadows },
      blur: { ...defaultTheme.blur },
    };

    const systemScheme = Appearance.getColorScheme();
    const isDark =
      settings.theme === "dark" ||
      (settings.theme === "system" && systemScheme === "dark");
    if (isDark) {
      newTheme.colors.background = "#1A1D21";
      newTheme.colors.textPrimary = "#E0E0E0";
      newTheme.colors.textSecondary = "#A0A0A0";
      newTheme.colors.primary = settings.primaryColor || "#4A90E2";
      newTheme.colors.success = "#27AE60";
    }

    newTheme.colors.primary = settings.primaryColor;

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

export const useTheme = () => useContext(ThemeContext);
