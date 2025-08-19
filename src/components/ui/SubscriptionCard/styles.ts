import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  content: {
    // padding já vem do GlassCard
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing.sm,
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
    marginRight: theme.spacing.sm,
  },
  nameSection: {
    flex: 1,
  },
  name: {
    ...theme.typography.headline,
    marginBottom: 2,
  },
  description: {
    ...theme.typography.caption1,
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
    marginBottom: theme.spacing.sm,
  },
  price: {
    ...theme.typography.title3,
  },
  billingCycle: {
    ...theme.typography.caption1,
    marginLeft: 2,
  },
  chargeSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  chargeInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  chargeDate: {
    ...theme.typography.caption1,
    marginLeft: theme.spacing.xs,
  },
  daysUntil: {
    ...theme.typography.caption1,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: theme.spacing.sm,
  },
  actionButton: {
    padding: theme.spacing.xs,
  },
});
