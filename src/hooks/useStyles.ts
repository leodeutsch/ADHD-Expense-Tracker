import { useMemo } from "react";
import { useTheme } from "./useTheme";

export function useStyles<T>(createStylesFn: (theme: any) => T): T {
  const currentTheme = useTheme();

  return useMemo(
    () => createStylesFn(currentTheme),
    [currentTheme, createStylesFn]
  );
}
