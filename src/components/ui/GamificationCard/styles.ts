import { StyleSheet } from "react-native";
import { Theme } from "../../../utils/theme";

export const createStyles = (currentTheme: Theme) =>
  StyleSheet.create({
    container: {
      marginBottom: currentTheme.spacing.lg,
    },
    streakSection: {
      marginBottom: currentTheme.spacing.md,
    },
    streakHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: currentTheme.spacing.sm,
    },
    emoji: {
      fontSize: 32,
      marginRight: currentTheme.spacing.sm,
    },
    streakInfo: {
      flex: 1,
    },
    streakNumber: {
      fontSize: 24,
      fontWeight: "bold",
    },
    streakLabel: {
      fontSize: 12,
      fontWeight: "500",
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    streakMessage: {
      fontSize: 14,
      fontWeight: "500",
      textAlign: "center",
      lineHeight: 20,
    },
    statsGrid: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginBottom: currentTheme.spacing.md,
      paddingVertical: currentTheme.spacing.sm,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: currentTheme.colors.glassBorder,
    },
    statItem: {
      alignItems: "center",
    },
    statValue: {
      fontSize: 16,
      fontWeight: "bold",
      marginTop: currentTheme.spacing.xs,
    },
    statLabel: {
      fontSize: 10,
      fontWeight: "500",
      marginTop: 2,
    },
    nextAchievement: {
      alignItems: "center",
    },
    achievementHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: currentTheme.spacing.xs,
    },
    nextLabel: {
      fontSize: 11,
      fontWeight: "500",
      marginLeft: currentTheme.spacing.xs,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    achievementTitle: {
      fontSize: 13,
      fontWeight: "600",
      marginBottom: currentTheme.spacing.sm,
      textAlign: "center",
    },
    progressBar: {
      width: "100%",
      height: 4,
      backgroundColor: "rgba(0,0,0,0.1)",
      borderRadius: 2,
      marginBottom: currentTheme.spacing.xs,
    },
    progressFill: {
      height: "100%",
      borderRadius: 2,
    },
    progressText: {
      fontSize: 10,
      fontWeight: "500",
    },
  });
