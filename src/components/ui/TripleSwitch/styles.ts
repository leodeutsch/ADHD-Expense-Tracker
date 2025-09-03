import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      alignItems: "center",
      marginVertical: currentTheme.spacing.md,
      paddingHorizontal: currentTheme.spacing.lg,
    },
    labelsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: currentTheme.spacing.md,
      paddingHorizontal: 0,
      position: "relative",
      width: "100%",
    },
    labelWrapper: {
      position: "absolute",
      alignItems: "center",
      justifyContent: "center",
    },
    label: {
      fontWeight: currentTheme.typography.caption1.fontWeight,
      color: currentTheme.colors.textSecondary,
      textAlign: "center",
    },
    activeLabel: {
      color: currentTheme.colors.primary,
      fontWeight: "600",
    },
    trackContainer: {
      justifyContent: "center",
    },
    track: {
      backgroundColor: currentTheme.colors.surface,
      borderWidth: 1,
      borderColor: currentTheme.colors.glassBorder,
      justifyContent: "center",
      position: "relative",
      elevation: 2,
      shadowColor: currentTheme.colors.primary,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    dotContainer: {
      position: "absolute",
      zIndex: 1,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: currentTheme.colors.gray4,
    },
    segment: {
      position: "absolute",
      top: 0,
      zIndex: 2,
    },
    thumb: {
      backgroundColor: currentTheme.colors.primary,
      position: "absolute",
      top: (40 - 32) / 2, // Center thumb vertically in track
      left: 0,
      zIndex: 3,
      elevation: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
    },
  });
