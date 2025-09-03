import React, { useEffect } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { useFocus } from "../../../contexts/FocusContext";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { useSettingsStore } from "../../../store/settingsStore";
import { Icon } from "../Icon";
import { createStyles } from "./styles";

export const FocusToggle: React.FC = () => {
  const { isFocusMode, focusTimer, toggleFocusMode } = useFocus();
  const { isFocusAvailable } = useSettingsStore();
  const styles = useStyles(createStyles);
  const currentTheme = useTheme();

  const animatedValue = useSharedValue(isFocusMode ? 1 : 0);
  const pulseValue = useSharedValue(1);
  const iconTranslate = useSharedValue(isFocusMode ? -2 : 12);

  useEffect(() => {
    animatedValue.value = withSpring(isFocusMode ? 1 : 0);
    iconTranslate.value = withSpring(isFocusMode ? -2 : 12, {
      damping: 20,
      stiffness: 300,
    });

    pulseValue.value = withSequence(
      withSpring(1.08, { damping: 15, stiffness: 300 }),
      withSpring(1, { damping: 15, stiffness: 300 })
    );
  }, [isFocusMode]);

  const animatedStyles = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      animatedValue.value,
      [0, 1],
      ["transparent", currentTheme.colors.secondary]
    );

    return {
      backgroundColor,
      transform: [{ scale: pulseValue.value }],
    };
  });

  const iconAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: iconTranslate.value }],
    };
  });

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handlePress = () => {
    pulseValue.value = withSequence(
      withSpring(1.05, { damping: 20, stiffness: 400 }),
      withSpring(1, { damping: 20, stiffness: 400 })
    );

    toggleFocusMode();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={!isFocusAvailable}
      activeOpacity={0.8}
    >
      <Animated.View style={[styles.container, animatedStyles]}>
        <Animated.View style={iconAnimatedStyle}>
          <Icon
            name={isFocusMode ? "eye-off" : "eye"}
            size={24}
            color={
              isFocusAvailable
                ? isFocusMode
                  ? currentTheme.colors.white
                  : currentTheme.colors.textSecondary
                : currentTheme.colors.danger
            }
          />
        </Animated.View>
        <View style={styles.textContainer}>
          {/* <Text
            style={[
              styles.label,
              {
                color: isFocusMode
                  ? currentTheme.colors.white
                  : currentTheme.colors.textSecondary,
              },
            ]}
          >
            {isFocusMode ? "Modo Foco" : "Ativar Foco"}
          </Text> */}
          {isFocusMode && (
            <Text style={[styles.timer, { color: currentTheme.colors.white }]}>
              {formatTime(focusTimer)}
            </Text>
          )}
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};
