import React from "react";
import { View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useScreenAnimation } from "../../../hooks/useScreenAnimation";

interface AnimatedScreenProps {
  children: React.ReactNode;
  style?: ViewStyle;
  fadeDirection?: "up" | "down" | "left" | "none";
  delay?: number;
  duration?: number;
}

export const AnimatedScreen: React.FC<AnimatedScreenProps> = ({
  children,
  style,
  fadeDirection = "up",
  delay = 0,
  duration = 300,
}) => {
  const { animationProgress } = useScreenAnimation();

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = withDelay(
      delay,
      withTiming(animationProgress.value, { duration })
    );

    let transform = [];

    switch (fadeDirection) {
      case "up":
        transform.push({
          translateY: withDelay(
            delay,
            withTiming(animationProgress.value === 0 ? 30 : 0, { duration })
          ),
        });
        break;
      case "down":
        transform.push({
          translateY: withDelay(
            delay,
            withTiming(animationProgress.value === 0 ? -30 : 0, { duration })
          ),
        });
        break;
      case "left":
        transform.push({
          translateX: withDelay(
            delay,
            withTiming(animationProgress.value === 0 ? 30 : 0, { duration })
          ),
        });
        break;
    }

    return {
      opacity,
      transform,
    };
  });

  if (fadeDirection === "none") {
    return <View style={style}>{children}</View>;
  }

  return (
    <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>
  );
};

// Componentes específicos para facilitar o uso
export const AnimatedSection: React.FC<{
  children: React.ReactNode;
  style?: ViewStyle;
  delay?: number;
  fadeDirection?: "up" | "down" | "left" | "none";
}> = ({ children, style, delay = 0, fadeDirection }) => (
  <AnimatedScreen style={style} delay={delay} fadeDirection={fadeDirection}>
    {children}
  </AnimatedScreen>
);
