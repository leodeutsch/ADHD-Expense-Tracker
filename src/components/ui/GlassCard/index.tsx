import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import type { ColorValue } from "react-native";
import { View, ViewStyle } from "react-native";
import { theme } from "../../../utils/theme";
import { styles } from "./styles";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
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
        return ["rgba(255, 255, 255, 0.9)", "rgba(255, 255, 255, 0.7)"];
      case "heavy":
        return ["rgba(255, 255, 255, 0.4)", "rgba(255, 255, 255, 0.2)"];
      default:
        return ["rgba(255, 255, 255, 0.7)", "rgba(255, 255, 255, 0.5)"];
    }
  };

  return (
    <View style={[styles.container, { borderRadius }, style]}>
      <BlurView
        intensity={getBlurIntensity()}
        style={[styles.blur, { borderRadius }]}
        tint="light"
      >
        <LinearGradient
          colors={getGradientColors()}
          style={[styles.gradient, { borderRadius, padding }]}
        >
          {children}
        </LinearGradient>
      </BlurView>
      <View style={[styles.border, { borderRadius }]} />
    </View>
  );
};
