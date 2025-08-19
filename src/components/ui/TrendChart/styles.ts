import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";
import { chartWidth } from "../ChartCard";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
  },
  chart: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    width: chartWidth,
    height: 120,
    paddingHorizontal: theme.spacing.sm,
  },
  barWrapper: {
    alignItems: "center",
  },
  barContainer: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: theme.spacing.sm,
  },
  bar: {
    width: "80%",
    borderRadius: 4,
    minHeight: 4,
  },
  monthLabel: {
    ...theme.typography.caption2,
    marginBottom: 2,
  },
  amountLabel: {
    ...theme.typography.caption2,
    fontWeight: "600",
  },
});
