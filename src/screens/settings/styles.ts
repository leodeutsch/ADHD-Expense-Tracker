import { StyleSheet } from "react-native";
import { Theme } from "../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
      paddingTop: currentTheme.spacing.xl,
    },
    scrollContent: {
      padding: currentTheme.spacing.md,
    },
    header: {
      paddingBlock: currentTheme.spacing.lg,
      paddingInline: currentTheme.spacing.sm,
    },
    title: {
      fontSize: currentTheme.typography.title1.fontSize,
      fontWeight: currentTheme.typography.headline.fontWeight,
      color: currentTheme.colors.textPrimary,
    },
    subtitle: {
      fontSize: currentTheme.typography.subhead.fontSize,
      fontWeight: currentTheme.typography.subhead.fontWeight,
      color: currentTheme.colors.textSecondary,
    },
    section: {
      backgroundColor: currentTheme.colors.background,
      marginBottom: 32,
      padding: 16,
    },
    sectionContainer: {
      backgroundColor: currentTheme.colors.backgroundSecondary,
      borderRadius: currentTheme.borderRadius.md,
    },
    sectionTitle: {
      marginBottom: currentTheme.spacing.md,
      fontSize: currentTheme.typography.title2.fontSize,
      fontWeight: currentTheme.typography.title2.fontWeight,
      color: currentTheme.colors.textPrimary,
    },
    bottomSheetContent: {
      padding: currentTheme.spacing.md,
    },
    bottomSheetTitle: {
      fontSize: currentTheme.typography.headline.fontSize,
      marginBottom: currentTheme.spacing.md,
      color: currentTheme.colors.textPrimary,
    },
    colorPicker: {
      width: "100%",
      height: 300,
    },
    optionButton: {
      paddingVertical: currentTheme.spacing.sm,
      paddingHorizontal: currentTheme.spacing.md,
      marginVertical: currentTheme.spacing.xs,
      borderRadius: currentTheme.borderRadius.sm,
    },
    optionText: {
      fontSize: currentTheme.typography.body.fontSize,
      color: currentTheme.colors.primary,
    },
  });
