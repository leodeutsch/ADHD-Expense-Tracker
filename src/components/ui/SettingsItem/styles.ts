import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const styles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 16,
      paddingHorizontal: 4,
      backgroundColor: currentTheme.colors.surface + "10",
      borderBottomWidth: 1,
      borderBottomColor: currentTheme.colors.glassBorder,
    },
    disabled: {
      opacity: 0.5,
    },
    leftContent: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      marginLeft: -8,
    },
    iconContainer: {
      width: 32,
      height: 32,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 12,
    },
    textContainer: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: "500",
      color: currentTheme.colors.info,
      marginBottom: 2,
    },
    subtitle: {
      fontSize: 14,
      color: currentTheme.colors.textSecondary,
      paddingRight: 16,
    },
    rightContent: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    valueText: {
      fontSize: 14,
      color: currentTheme.colors.textSecondary,
      marginRight: 4,
    },
  });
