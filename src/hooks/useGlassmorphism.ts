import { useTheme } from "./useTheme";

export const useGlassmorphism = () => {
  const currentTheme = useTheme();

  const isEnabled = currentTheme.settings?.useGlassmorphism ?? true;

  const getCardStyle = (surfaceColor: string, borderColor: string) => {
    if (isEnabled) {
      return {
        backgroundColor: "transparent",
        borderColor: borderColor + "40",
      };
    }

    return {
      backgroundColor: surfaceColor,
      borderColor: borderColor,
    };
  };

  return {
    isEnabled,
    getCardStyle,
  };
};
