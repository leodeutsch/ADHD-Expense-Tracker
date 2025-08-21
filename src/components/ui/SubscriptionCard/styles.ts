import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      marginBottom: currentTheme.spacing.md,
    },
    content: {
      // padding já vem do GlassCard
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: currentTheme.spacing.sm,
    },
    leftSection: {
      flexDirection: "row",
      alignItems: "flex-start",
      flex: 1,
    },
    categoryIndicator: {
      width: 4,
      height: 40,
      borderRadius: 2,
      marginRight: currentTheme.spacing.sm,
    },
    nameSection: {
      flex: 1,
    },
    name: {
      ...currentTheme.typography.headline,
      marginBottom: 2,
    },
    description: {
      ...currentTheme.typography.caption1,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginTop: 4,
    },
    priceSection: {
      flexDirection: "row",
      alignItems: "baseline",
      marginBottom: currentTheme.spacing.sm,
    },
    price: {
      ...currentTheme.typography.title3,
    },
    billingCycle: {
      ...currentTheme.typography.caption1,
      marginLeft: 2,
    },
    chargeSection: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: currentTheme.spacing.sm,
    },
    chargeInfo: {
      flexDirection: "row",
      alignItems: "center",
    },
    chargeDate: {
      ...currentTheme.typography.caption1,
      marginLeft: currentTheme.spacing.xs,
    },
    daysUntil: {
      ...currentTheme.typography.caption1,
      fontWeight: "600",
    },
    actions: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: currentTheme.spacing.sm,
    },
    actionButton: {
      padding: currentTheme.spacing.xs,
    },
  });
