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
      alignItems: "center",
      marginBottom: currentTheme.spacing.sm,
    },
    iconContainer: {
      width: 32,
      height: 32,
      borderRadius: currentTheme.borderRadius.sm,
      alignItems: "center",
      justifyContent: "center",
      marginRight: currentTheme.spacing.sm,
    },
    title: {
      ...currentTheme.typography.subhead,
      fontWeight: "500",
    },
    value: {
      ...currentTheme.typography.title1,
      marginBottom: currentTheme.spacing.xs,
    },
    subtitle: {
      ...currentTheme.typography.caption1,
    },
  });
