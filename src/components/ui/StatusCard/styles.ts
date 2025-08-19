import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  content: {},
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: theme.borderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginRight: theme.spacing.sm,
  },
  title: {
    ...theme.typography.subhead,
    fontWeight: "500",
  },
  value: {
    ...theme.typography.title1,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.typography.caption1,
  },
});
