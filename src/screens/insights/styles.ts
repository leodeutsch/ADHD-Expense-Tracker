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
  title: {
    ...theme.typography.largeTitle,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.body,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  metricsGrid: {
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
  periodSelector: {
    flexDirection: "row",
    marginBottom: theme.spacing.lg,
    backgroundColor: "rgba(0,0,0,0.05)",
    borderRadius: theme.borderRadius.md,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: "center",
    borderRadius: theme.borderRadius.sm,
  },
  periodButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  periodText: {
    ...theme.typography.subhead,
    fontWeight: "600",
  },
  periodTextActive: {
    color: theme.colors.white,
  },
  actionsGrid: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  actionItem: {
    flex: 1,
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    backgroundColor: "rgba(0,0,0,0.02)",
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  actionText: {
    ...theme.typography.caption1,
    fontWeight: "600",
    marginTop: theme.spacing.xs,
    textAlign: "center",
  },
  emptyContent: {
    alignItems: "center",
    paddingVertical: theme.spacing.xxl,
  },
  emptyTitle: {
    ...theme.typography.title2,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  emptySubtitle: {
    ...theme.typography.body,
    textAlign: "center",
    lineHeight: 22,
  },
  bottomSpacing: {
    height: 120,
  },
});
