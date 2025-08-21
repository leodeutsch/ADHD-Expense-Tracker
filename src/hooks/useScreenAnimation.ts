import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { useSharedValue } from "react-native-reanimated";

export const useScreenAnimation = () => {
  const animationProgress = useSharedValue(0);
  const isAnimating = useSharedValue(false);

  useFocusEffect(
    useCallback(() => {
      // Reset animation when screen comes into focus
      animationProgress.value = 0;
      isAnimating.value = true;

      // Start animation after a small delay
      const timer = setTimeout(() => {
        animationProgress.value = 1;
      }, 50);

      return () => {
        clearTimeout(timer);
        // Reset when leaving
        animationProgress.value = 0;
        isAnimating.value = false;
      };
    }, [])
  );

  return {
    animationProgress,
    isAnimating,
  };
};
