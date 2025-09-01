import { useMemo } from "react";
import { useTheme } from "./useTheme";

export const useStyles = <T>(createStyles: (theme: any) => T): T => {
  const theme = useTheme();

  return useMemo(() => {
    return createStyles(theme);
  }, [theme, createStyles]);
};

// Add a new hook for animations
export const useAnimationDuration = () => {
  const theme = useTheme();
  return theme.settings?.reducedMotion ? 0 : 300;
};
