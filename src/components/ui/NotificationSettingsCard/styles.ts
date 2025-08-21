import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  titleSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  title: {
    ...theme.typography.headline,
    marginLeft: theme.spacing.sm,
  },
  subtitle: {
    ...theme.typography.caption1,
  },
  content: {},
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingText: {
    marginLeft: theme.spacing.sm,
    flex: 1,
  },
  settingTitle: {
    ...theme.typography.callout,
    fontWeight: "600",
  },
  settingSubtitle: {
    ...theme.typography.caption1,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.05)",
    marginVertical: theme.spacing.md,
  },
  testButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.borderRadius.sm,
    marginBottom: theme.spacing.md,
  },
  testButtonText: {
    ...theme.typography.callout,
    fontWeight: "600",
    marginLeft: theme.spacing.xs,
  },
  helpText: {
    ...theme.typography.caption1,
    textAlign: "center",
    lineHeight: 16,
    fontStyle: "italic",
  },
});
