import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      borderRadius: 16,
      overflow: "hidden",
      marginVertical: 8,
    },
    overlay: {
      backgroundColor: currentTheme.colors.surface + "80",
      padding: 16,
      borderRadius: currentTheme.borderRadius.lg,
      borderColor: currentTheme.colors.gray3 + "40",
    },
    blur: {
      flex: 1,
    },
    gradient: {
      flex: 1,
    },
    border: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      borderWidth: 1,
      borderColor: currentTheme.colors.glassBorder,
    },
  });
