import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      padding: 20,
      marginVertical: 8,
      alignItems: "center",

      backgroundColor: "rgba(76, 175, 80, 0.1)",
      borderWidth: 1,
      borderColor: "rgba(76, 175, 80, 0.2)",
    },

    header: {
      alignItems: "center",
      marginBottom: 12,
    },

    emoji: {
      fontSize: 48,
      marginBottom: 8,

      textShadowColor: currentTheme.shadows.sm.shadowColor,
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },

    streakNumber: {
      fontSize: 36,
      fontWeight: "bold",
      color: currentTheme.colors.primary,
      marginBottom: 4,

      textShadowColor: "rgba(76, 175, 80, 0.3)",
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
    },

    streakLabel: {
      fontSize: 14,
      color: currentTheme.colors.textSecondary,
      fontWeight: "600",
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },

    encouragement: {
      fontSize: 16,
      color: currentTheme.colors.textSecondary,
      textAlign: "center",
      lineHeight: 22,
      fontWeight: "500",

      paddingHorizontal: 4,

      textShadowColor: currentTheme.shadows.sm.shadowColor,
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 1,
    },
  });
