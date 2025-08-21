import { StyleSheet } from "react-native";
import { Theme } from "../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: currentTheme.colors.background,
    },
    content: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: currentTheme.spacing.md,
    },
    title: {
      ...currentTheme.typography.largeTitle,
      color: currentTheme.colors.textPrimary,
      marginBottom: currentTheme.spacing.sm,
    },
    subtitle: {
      ...currentTheme.typography.body,
      color: currentTheme.colors.textSecondary,
    },
  });
