import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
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
    marginRight: theme.spacing.sm,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    ...theme.typography.callout,
    fontWeight: "600",
    marginBottom: theme.spacing.xs,
  },
  description: {
    ...theme.typography.subhead,
    lineHeight: 20,
  },
});
