import { StyleSheet } from "react-native";
import { Theme } from "../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: currentTheme.colors.background,
    },
    safeArea: {
      flex: 1,
      paddingBlock: currentTheme.spacing.xl,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: currentTheme.spacing.md,
    },
    header: {
      paddingTop: currentTheme.spacing.lg,
      paddingBottom: currentTheme.spacing.md,
    },
    headerContent: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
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
    },
    card: {
      backgroundColor: currentTheme.colors.backgroundSecondary,
      borderRadius: currentTheme.borderRadius.md,
    },
    cardText: {
      ...currentTheme.typography.headline,
      color: currentTheme.colors.textPrimary,
    },
    cardSubText: {
      color: currentTheme.colors.textSecondary,
    },
    section: {
      marginBottom: currentTheme.spacing.lg,
    },
    addButton: {
      padding: currentTheme.spacing.sm,
      borderRadius: currentTheme.borderRadius.round,
      backgroundColor: currentTheme.colors.primary,
      elevation: 4,
      shadowOffset: currentTheme.shadows.md.shadowOffset,
      shadowOpacity: currentTheme.shadows.md.shadowOpacity,
      shadowRadius: currentTheme.shadows.md.shadowRadius,
    },
    bottomSpacing: {
      height: 100,
    },
  });
