import { StyleSheet } from "react-native";
import { Theme } from "../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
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
    title: {
      ...currentTheme.typography.largeTitle,
    },
    addButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: currentTheme.colors.primary,
      alignItems: "center",
      justifyContent: "center",
      ...currentTheme.shadows.md,
    },
    section: {
      marginBottom: currentTheme.spacing.lg,
    },
    summaryContent: {},
    summaryMain: {
      alignItems: "center",
      marginBottom: currentTheme.spacing.md,
    },
    summaryLabel: {
      ...currentTheme.typography.subhead,
      marginBottom: currentTheme.spacing.xs,
    },
    summaryValue: {
      ...currentTheme.typography.largeTitle,
    },
    summaryStats: {
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
    },
    statItem: {
      alignItems: "center",
      flex: 1,
    },
    statValue: {
      ...currentTheme.typography.title2,
      fontWeight: "700",
    },
    statLabel: {
      ...currentTheme.typography.caption1,
      marginTop: 2,
    },
    statDivider: {
      width: 1,
      height: 32,
      backgroundColor: "rgba(0,0,0,0.1)",
    },
    filtersContent: {
      paddingRight: currentTheme.spacing.md,
      gap: currentTheme.spacing.sm,
    },
    filterButton: {
      paddingHorizontal: currentTheme.spacing.md,
      paddingVertical: currentTheme.spacing.sm,
      borderRadius: currentTheme.borderRadius.xl,
      backgroundColor: currentTheme.blur.heavy + "10",
      borderWidth: 1,
      borderColor: currentTheme.colors.glassBorder,
    },
    filterButtonActive: {
      backgroundColor: currentTheme.colors.primary,
      borderColor: currentTheme.colors.primary,
    },
    filterText: {
      ...currentTheme.typography.subhead,
      fontWeight: "600",
    },
    filterTextActive: {
      color: currentTheme.colors.white,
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
      marginBottom: currentTheme.spacing.lg,
    },
    emptyButton: {
      paddingHorizontal: currentTheme.spacing.lg,
      paddingVertical: currentTheme.spacing.sm,
    },
    emptyButtonText: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
    },
    bottomSpacing: {
      height: 100,
    },
  });
