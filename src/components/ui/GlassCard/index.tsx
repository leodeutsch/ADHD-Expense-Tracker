import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import type { ColorValue } from "react-native";
import { Platform, View, ViewStyle } from "react-native";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { theme } from "../../../utils/theme";
import { createStyles } from "./styles";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle | any;
  intensity?: number;
  variant?: "light" | "medium" | "heavy";
  borderRadius?: number;
  padding?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = 20,
  variant = "medium",
  borderRadius = theme.borderRadius.md,
  padding = theme.spacing.md,
}) => {
  const styles = useStyles(createStyles);
  const currentTheme = useTheme();

  const getBlurIntensity = () => {
    switch (variant) {
      case "light":
        return intensity * 0.7;
      case "heavy":
        return intensity * 1.5;
      default:
        return intensity;
    }
  };

  const getGradientColors = (): [ColorValue, ColorValue] => {
    switch (variant) {
      case "light":
        return [currentTheme.blur.medium, currentTheme.blur.light];
      case "heavy":
        return [currentTheme.blur.heavy, currentTheme.blur.medium];
      default:
        return [currentTheme.blur.heavy, currentTheme.blur.light];
    }
  };

  const effectiveIntensity =
    Platform.OS === "android" ? getBlurIntensity() / 2 : getBlurIntensity();
  const tint = Platform.OS === "android" ? "default" : "light";

  return (
    <View style={[styles.container, { borderRadius }, style]}>
      <BlurView
        intensity={effectiveIntensity}
        style={[styles.blur, { borderRadius }]}
        tint={tint}
        pointerEvents="box-none"
      >
        <LinearGradient
          colors={getGradientColors()}
          style={[styles.gradient, { borderRadius, padding }]}
          pointerEvents="box-none"
        >
          {children}
        </LinearGradient>
      </BlurView>
      <View style={[styles.border, { borderRadius }]} pointerEvents="none" />
    </View>
  );
};
