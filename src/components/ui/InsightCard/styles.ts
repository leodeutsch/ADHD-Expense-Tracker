import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      marginBottom: currentTheme.spacing.md,
    },
    content: {},
    header: {
      flexDirection: "row",
      alignItems: "flex-start",
    },
    iconContainer: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
      marginRight: currentTheme.spacing.sm,
    },
    textContainer: {
      flex: 1,
    },
    title: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
      marginBottom: currentTheme.spacing.xs,
    },
    description: {
      ...currentTheme.typography.subhead,
      lineHeight: 20,
    },
  });
