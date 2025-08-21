import { StyleSheet } from "react-native";
import { theme } from "../../../utils/theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    width: 72,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  textContainer: {
    marginLeft: theme.spacing.xs,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
  },
  timer: {
    fontSize: 10,
    fontWeight: "500",
    opacity: 0.8,
  },
});
