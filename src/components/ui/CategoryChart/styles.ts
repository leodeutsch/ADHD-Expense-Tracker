import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      width: "100%",
    },
    barContainer: {
      marginBottom: currentTheme.spacing.md,
    },
    barLabel: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: currentTheme.spacing.xs,
    },
    categoryInfo: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    categoryDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginRight: currentTheme.spacing.sm,
    },
    categoryName: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
      flex: 1,
    },
    categoryValue: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
    },
    barTrack: {
      height: 8,
      backgroundColor: "rgba(0,0,0,0.05)",
      borderRadius: 4,
      overflow: "hidden",
      marginBottom: currentTheme.spacing.xs,
    },
    barFill: {
      height: "100%",
      borderRadius: 4,
    },
    percentage: {
      ...currentTheme.typography.caption1,
      textAlign: "right",
    },
  });
