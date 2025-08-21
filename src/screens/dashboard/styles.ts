import { StyleSheet } from "react-native";
import { theme } from "../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: theme.spacing.xl,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.md,
  },
  header: {
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  greeting: {
    ...theme.typography.largeTitle,
    marginBottom: theme.spacing.xs,
    flex: 1,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    marginLeft: theme.spacing.sm,
  },
  subtitle: {
    ...theme.typography.subhead,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  statusGrid: {
    gap: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.headline,
    marginLeft: theme.spacing.sm,
  },
  subscriptionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.05)",
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: theme.spacing.sm,
  },
  subscriptionInfo: {
    flex: 1,
  },
  subscriptionName: {
    ...theme.typography.callout,
    fontWeight: "600",
  },
  subscriptionDate: {
    ...theme.typography.caption1,
  },
  subscriptionPrice: {
    ...theme.typography.callout,
    fontWeight: "700",
  },
  categoryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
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
    marginRight: theme.spacing.sm,
  },
  categoryName: {
    ...theme.typography.callout,
    fontWeight: "600",
  },
  categoryCount: {
    ...theme.typography.caption1,
  },
  categoryAmount: {
    alignItems: "flex-end",
  },
  categoryPrice: {
    ...theme.typography.callout,
    fontWeight: "700",
  },
  categoryPercentage: {
    ...theme.typography.caption1,
  },
  insightItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: theme.spacing.sm,
  },
  insightText: {
    ...theme.typography.body,
    marginLeft: theme.spacing.sm,
    flex: 1,
    lineHeight: 22,
  },
  bottomSpacing: {
    height: 100,
  },
});
