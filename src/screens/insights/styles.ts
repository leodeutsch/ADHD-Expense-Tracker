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
    title: {
      ...currentTheme.typography.largeTitle,
      marginBottom: currentTheme.spacing.xs,
    },
    subtitle: {
      ...currentTheme.typography.body,
    },
    section: {
      marginBottom: currentTheme.spacing.lg,
    },
    metricsGrid: {
      gap: currentTheme.spacing.md,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: currentTheme.spacing.md,
    },
    sectionTitle: {
      ...currentTheme.typography.headline,
      marginLeft: currentTheme.spacing.sm,
    },
    periodSelector: {
      flexDirection: "row",
      marginBottom: currentTheme.spacing.lg,
      backgroundColor: "rgba(0,0,0,0.05)",
      borderRadius: currentTheme.borderRadius.md,
      padding: 4,
    },
    periodButton: {
      flex: 1,
      paddingVertical: currentTheme.spacing.sm,
      alignItems: "center",
      borderRadius: currentTheme.borderRadius.sm,
    },
    periodButtonActive: {
      backgroundColor: currentTheme.colors.primary,
    },
    periodText: {
      ...currentTheme.typography.subhead,
      fontWeight: "600",
    },
    periodTextActive: {
      color: currentTheme.colors.white,
    },
    actionsGrid: {
      flexDirection: "row",
      gap: currentTheme.spacing.md,
    },
    actionItem: {
      flex: 1,
      alignItems: "center",
      paddingVertical: currentTheme.spacing.md,
      backgroundColor: "rgba(0,0,0,0.02)",
      borderRadius: currentTheme.borderRadius.md,
      borderWidth: 1,
      borderColor: "rgba(0,0,0,0.05)",
    },
    actionText: {
      ...currentTheme.typography.caption1,
      fontWeight: "600",
      marginTop: currentTheme.spacing.xs,
      textAlign: "center",
    },
    emptyContent: {
      alignItems: "center",
      paddingVertical: currentTheme.spacing.xxl,
    },
    emptyTitle: {
      ...currentTheme.typography.title2,
      marginTop: currentTheme.spacing.md,
      marginBottom: currentTheme.spacing.sm,
    },
    emptySubtitle: {
      ...currentTheme.typography.body,
      textAlign: "center",
      lineHeight: 22,
    },
    bottomSpacing: {
      height: 120,
    },
  });
