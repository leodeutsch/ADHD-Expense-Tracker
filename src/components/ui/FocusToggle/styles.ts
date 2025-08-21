import { StyleSheet } from "react-native";
import { Theme, theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      width: 72,
      borderRadius: theme.borderRadius.lg,
    },
    textContainer: {
      marginLeft: currentTheme.spacing.xs,
    },
    label: {
      fontSize: 12,
      fontWeight: "600",
    },
    timer: {
      fontSize: 10,
      fontWeight: "500",
      opacity: 0.8,
    },
  });
