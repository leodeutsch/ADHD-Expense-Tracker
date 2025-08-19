import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  titleSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  titleText: {
    marginLeft: theme.spacing.sm,
    flex: 1,
  },
  title: {
    ...theme.typography.headline,
    fontWeight: "600",
  },
  subtitle: {
    ...theme.typography.caption1,
    marginTop: 2,
  },
  content: {
    alignItems: "center",
  },
});
