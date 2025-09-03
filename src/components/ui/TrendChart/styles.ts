import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";
import { chartWidth } from "../ChartCard";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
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
      paddingHorizontal: currentTheme.spacing.sm,
    },
    barWrapper: {
      alignItems: "center",
    },
    barContainer: {
      flex: 1,
      justifyContent: "flex-end",
      marginBottom: currentTheme.spacing.sm,
    },
    bar: {
      width: "80%",
      borderRadius: 4,
      minHeight: 4,
    },
    monthLabel: {
      ...currentTheme.typography.caption2,
      marginBottom: 2,
    },
    amountLabel: {
      ...currentTheme.typography.caption2,
      fontWeight: "600",
    },
  });
