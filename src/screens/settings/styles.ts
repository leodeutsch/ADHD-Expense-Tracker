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
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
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
      marginBottom: 32,
      padding: 16,
    },
    sectionContainer: {
      backgroundColor: currentTheme.colors.surface,
      borderRadius: currentTheme.borderRadius.md,
    },
    sectionTitle: {
      fontSize: currentTheme.typography.headline.fontSize,
      fontWeight: currentTheme.typography.headline.fontWeight,
      color: currentTheme.colors.textPrimary,
      marginBottom: currentTheme.spacing.md,
    },
    // Bottom Sheet Styles
    bottomSheetOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: `${currentTheme.colors.black}40`,
    },
    bottomSheetContent: {
      flex: 1,
      padding: currentTheme.spacing.lg,
    },
    bottomSheetTitle: {
      fontSize: currentTheme.typography.title2.fontSize,
      fontWeight: currentTheme.typography.title2.fontWeight,
      color: currentTheme.colors.textPrimary,
      marginBottom: currentTheme.spacing.lg,
      textAlign: "center",
    },
    bottomSheetStyle: {
      shadowColor: currentTheme.shadows.md.shadowColor,
      shadowOffset: currentTheme.shadows.md.shadowOffset,
      shadowOpacity: currentTheme.shadows.md.shadowOpacity,
      shadowRadius: currentTheme.shadows.md.shadowRadius,
      elevation: 5,
      overflow: "hidden",
    },
    bottomSheetBackground: {
      backgroundColor: currentTheme.colors.background,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
    },
    bottomSheetHandle: {
      backgroundColor: currentTheme.colors.background,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingTop: 10,
    },
    bottomSheetHandleIndicator: {
      backgroundColor: currentTheme.colors.textSecondary,
      width: 40,
      height: 4,
    },
    optionButton: {
      paddingVertical: currentTheme.spacing.md,
      paddingHorizontal: currentTheme.spacing.lg,
      backgroundColor: currentTheme.colors.surface,
      borderRadius: currentTheme.borderRadius.md,
      marginBottom: currentTheme.spacing.sm,
      borderWidth: 1,
      borderColor: currentTheme.colors.glassBorder,
    },
    optionText: {
      fontSize: currentTheme.typography.callout.fontSize,
      fontWeight: currentTheme.typography.callout.fontWeight,
      color: currentTheme.colors.textPrimary,
      textAlign: "center",
    },
    colorPicker: {
      width: "100%",
      height: 200,
      marginVertical: currentTheme.spacing.md,
    },
    colorTile: {
      width: "45%",
      height: 80,
      margin: "2.5%",
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      elevation: 2,
      shadowColor: currentTheme.shadows.md.shadowColor,
      shadowOffset: currentTheme.shadows.md.shadowOffset,
      shadowOpacity: currentTheme.shadows.md.shadowOpacity,
      shadowRadius: currentTheme.shadows.md.shadowRadius,
    },
    colorLabel: {
      color: currentTheme.colors.textPrimary,
      fontWeight: "bold",
    },
    colorGridContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
    },
    colorGrid: {
      flexGrow: 1,
      paddingBottom: 80,
    },
  });
