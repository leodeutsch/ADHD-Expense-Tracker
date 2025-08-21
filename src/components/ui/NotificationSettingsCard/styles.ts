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
      marginBottom: currentTheme.spacing.xs,
    },
    title: {
      ...currentTheme.typography.headline,
      marginLeft: currentTheme.spacing.sm,
    },
    subtitle: {
      ...currentTheme.typography.caption1,
    },
    content: {},
    settingRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: currentTheme.spacing.sm,
    },
    settingInfo: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    settingText: {
      marginLeft: currentTheme.spacing.sm,
      flex: 1,
    },
    settingTitle: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
    },
    settingSubtitle: {
      ...currentTheme.typography.caption1,
      marginTop: 2,
    },
    divider: {
      height: 1,
      backgroundColor: "rgba(0,0,0,0.05)",
      marginVertical: currentTheme.spacing.md,
    },
    testButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: currentTheme.spacing.sm,
      paddingHorizontal: currentTheme.spacing.md,
      borderRadius: currentTheme.borderRadius.sm,
      marginBottom: currentTheme.spacing.md,
    },
    testButtonText: {
      ...currentTheme.typography.callout,
      fontWeight: "600",
      marginLeft: currentTheme.spacing.xs,
    },
    helpText: {
      ...currentTheme.typography.caption1,
      textAlign: "center",
      lineHeight: 16,
      fontStyle: "italic",
    },
  });
