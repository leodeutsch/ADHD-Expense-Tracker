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
    greeting: {
      ...currentTheme.typography.largeTitle,
      marginBottom: currentTheme.spacing.xs,
      flex: 1,
    },
    settingsButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: currentTheme.spacing.sm,
    },
    subtitle: {
      ...currentTheme.typography.subhead,
    },
    section: {
      marginBottom: currentTheme.spacing.lg,
    },
    statusGrid: {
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
    subscriptionItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: currentTheme.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: "rgba(0,0,0,0.05)",
    },
    categoryDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginRight: currentTheme.spacing.sm,
    },
    subscriptionInfo: {
      flex: 1,
    },
    subscriptionName: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
    },
    subscriptionDate: {
      ...currentTheme.typography.caption1,
    },
    subscriptionPrice: {
      ...currentTheme.typography.callout,
      fontWeight: "700",
    },
    categoryItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: currentTheme.spacing.sm,
    },
    categoryInfo: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    categoryColor: {
      width: 16,
      height: 16,
      borderRadius: 8,
      marginRight: currentTheme.spacing.sm,
    },
    categoryName: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
    },
    categoryCount: {
      ...currentTheme.typography.caption1,
    },
    categoryAmount: {
      alignItems: "flex-end",
    },
    categoryPrice: {
      ...currentTheme.typography.callout,
      fontWeight: "700",
    },
    categoryPercentage: {
      ...currentTheme.typography.caption1,
    },
    insightItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: currentTheme.spacing.sm,
    },
    insightText: {
      ...currentTheme.typography.body,
      marginLeft: currentTheme.spacing.sm,
      flex: 1,
      lineHeight: 22,
    },
    bottomSpacing: {
      height: 100,
    },
  });
