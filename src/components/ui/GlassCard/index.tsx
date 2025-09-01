import { BlurView } from "expo-blur";
import React from "react";
import { View } from "react-native";
import { useStyles } from "../../../hooks/useStyles";
import { createStyles } from "./styles";

interface GlassCardProps {
  children: React.ReactNode;
  style?: any;
  intensity?: number;
  border?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = 20,
  border = true,
}) => {
  const styles = useStyles(createStyles);

  return (
    <BlurView intensity={intensity} style={[styles.container, style]}>
      <View style={[styles.overlay, { borderWidth: border ? 1 : 0 }]}>
        {children}
      </View>
    </BlurView>
  );
};
