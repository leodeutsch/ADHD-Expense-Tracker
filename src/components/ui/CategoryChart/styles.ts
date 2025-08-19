import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  barContainer: {
    marginBottom: theme.spacing.md,
  },
  barLabel: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  categoryInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: theme.spacing.sm,
  },
  categoryName: {
    ...theme.typography.callout,
    fontWeight: "600",
    flex: 1,
  },
  categoryValue: {
    ...theme.typography.callout,
    fontWeight: "600",
  },
  barTrack: {
    height: 8,
    backgroundColor: "rgba(0,0,0,0.05)",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: theme.spacing.xs,
  },
  barFill: {
    height: "100%",
    borderRadius: 4,
  },
  percentage: {
    ...theme.typography.caption1,
    textAlign: "right",
  },
});
