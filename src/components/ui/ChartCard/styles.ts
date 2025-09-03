import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      marginBottom: currentTheme.spacing.lg,
    },
    header: {
      marginBottom: currentTheme.spacing.md,
    },
    titleSection: {
      flexDirection: "row",
      alignItems: "center",
    },
    titleText: {
      marginLeft: currentTheme.spacing.sm,
      flex: 1,
    },
    title: {
      ...currentTheme.typography.headline,
      fontWeight: "600",
    },
    subtitle: {
      ...currentTheme.typography.caption1,
      marginTop: 2,
    },
    content: {
      alignItems: "center",
    },
  });
