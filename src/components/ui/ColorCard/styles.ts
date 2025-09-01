import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      margin: currentTheme.spacing.sm,
    },
    animatedView: {
      borderRadius: currentTheme.borderRadius.lg + 6,
      overflow: "hidden",
      height: 104,
      elevation: 8,
      shadowOpacity: 0.25,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 0 },
      backgroundColor: currentTheme.colors.background,
    },
    cardBackground: {
      flex: 1,
      borderRadius: currentTheme.borderRadius.lg,
      backgroundColor: currentTheme.colors.background,
      padding: currentTheme.spacing.sm,
      justifyContent: "space-between",
    },
    colorRectangle: {
      height: 72,
      borderRadius: currentTheme.borderRadius.md,
      marginBottom: currentTheme.spacing.xs,
      elevation: 2,
      shadowOpacity: 0.1,
      shadowRadius: 2,
      shadowOffset: { width: 0, height: 1 },
    },
    textContainer: {
      paddingHorizontal: currentTheme.spacing.sm + 2,
      alignItems: "flex-start",
    },
    label: {
      fontSize: currentTheme.typography.caption1.fontSize,
      fontWeight: currentTheme.typography.caption1.fontWeight,
      fontStyle: "italic",
      color: currentTheme.colors.textPrimary,
      textAlign: "center",
      textShadowColor: currentTheme.colors.textSecondary,
      textShadowOffset: { width: 0.2, height: 0.2 },
      textShadowRadius: 0.2,
    },
  });
