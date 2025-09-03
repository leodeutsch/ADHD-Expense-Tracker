import React, { useEffect, useRef } from "react";
import { Animated, TouchableOpacity, ViewStyle } from "react-native";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { createStyles } from "./styles";

interface CustomSwitchProps {
  value: boolean;
  onValueChange?: (value: boolean) => void;
  trackWidth?: number;
  trackHeight?: number;
  thumbSize?: number;
  disabled?: boolean;
  style?: ViewStyle;
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({
  value,
  onValueChange,
  trackWidth = 56,
  trackHeight = 32,
  thumbSize = 24,
  disabled = false,
  style,
}) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [value, animatedValue]);

  const handlePress = () => {
    if (disabled || !onValueChange) return;
    onValueChange(!value);
  };

  const thumbPosition = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [4, trackWidth - thumbSize - 4],
  });

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [currentTheme.colors.gray3, currentTheme.colors.primary],
  });

  const shadowOpacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.1, 0.25],
  });

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      disabled={disabled}
      style={[
        styles.container,
        {
          width: trackWidth,
          height: trackHeight,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      <Animated.View
        style={[
          styles.track,
          {
            width: trackWidth,
            height: trackHeight,
            backgroundColor:
              value === true
                ? backgroundColor
                : `${currentTheme.colors.danger}CC`,
            borderRadius: value === true ? trackHeight / 2 : 8,
            shadowOpacity,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: value === true ? thumbSize / 2 : 4,
              transform: [{ translateX: thumbPosition }],
            },
          ]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};
