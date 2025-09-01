import React, { useEffect, useRef } from "react";
import {
  Animated,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { useAnimationDuration, useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { createStyles } from "./styles";

interface TripleSwitchProps {
  value: [boolean, boolean, boolean];
  onValueChange?: (value: [boolean, boolean, boolean]) => void;
  labels?: [string, string, string];
  trackWidth?: number;
  trackHeight?: number;
  thumbSize?: number;
  disabled?: boolean;
  style?: ViewStyle;
}

export const TripleSwitch: React.FC<TripleSwitchProps> = ({
  value,
  onValueChange,
  labels = ["Option 1", "Option 2", "Option 3"],
  trackWidth = 320,
  trackHeight = 32,
  thumbSize = 24,
  disabled = false,
  style,
}) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const animatedValue = useRef(new Animated.Value(getActiveIndex())).current;
  const animationDuration = useAnimationDuration();

  const animateToPosition = (position: number) => {
    Animated.timing(animatedValue, {
      toValue: position,
      duration: animationDuration,
      useNativeDriver: false,
    }).start();
  };

  function getActiveIndex(): number {
    if (value[0]) return 0;
    if (value[1]) return 1;
    if (value[2]) return 2;
    return 0;
  }

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: getActiveIndex(),
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [value, animatedValue]);

  const handlePress = (index: number) => {
    if (disabled || !onValueChange) return;

    const newValue: [boolean, boolean, boolean] = [false, false, false];
    newValue[index] = true;
    animateToPosition(index);
    onValueChange(newValue);
  };

  const touchSegmentWidth = trackWidth / 3;
  const dotRadius = 4;
  const edgeMargin = thumbSize / 2 + 4;

  const segmentCenters = [edgeMargin, trackWidth / 2, trackWidth - edgeMargin];

  const dotPositions = segmentCenters.map((center) => center - dotRadius);

  const thumbPosition = animatedValue.interpolate({
    inputRange: [0, 1, 2],
    outputRange: segmentCenters.map((center) => center - thumbSize / 2),
  });

  const getFontSizeForA = (index: number, isActive: boolean) => {
    const isAllA = labels.every((label) => label === "A");

    if (!isAllA) {
      return currentTheme.typography.caption1.fontSize;
    }

    if (isActive) {
      switch (index) {
        case 0:
          return 12;
        case 1:
          return 18;
        case 2:
          return 24;
        default:
          return currentTheme.typography.caption1.fontSize;
      }
    }

    switch (index) {
      case 0:
        return 12;
      case 1:
        return 18;
      case 2:
        return 24;
      default:
        return currentTheme.typography.caption1.fontSize;
    }
  };

  const activeIndex = getActiveIndex();

  return (
    <View style={[styles.container, style]}>
      {/* Labels */}
      <View style={[styles.labelsContainer, { width: trackWidth }]}>
        {labels.map((label, index) => (
          <View
            key={index}
            style={[
              styles.labelWrapper,
              {
                left: segmentCenters[index] - touchSegmentWidth / 2,
                width: touchSegmentWidth,
              },
            ]}
          >
            <Text
              style={[
                styles.label,
                activeIndex === index && styles.activeLabel,
                {
                  fontSize: getFontSizeForA(index, activeIndex === index),
                },
              ]}
            >
              {label}
            </Text>
          </View>
        ))}
      </View>

      {/* Track */}
      <View
        style={[
          styles.trackContainer,
          {
            width: trackWidth,
            height: trackHeight,
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        <View
          style={[
            styles.track,
            {
              width: trackWidth,
              height: trackHeight,
              borderRadius: trackHeight / 2,
            },
          ]}
        >
          {/* Dots positioned at segment centers */}
          {dotPositions.map((left, index) => (
            <View
              key={index}
              style={[
                styles.dotContainer,
                {
                  left,
                  top: trackHeight / 2 - dotRadius,
                },
              ]}
            >
              <View style={[styles.dot]} />
            </View>
          ))}

          {/* Touch areas */}
          {[0, 1, 2].map((index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.segment,
                {
                  left: touchSegmentWidth * index,
                  width: touchSegmentWidth,
                  height: trackHeight,
                },
              ]}
              onPress={() => handlePress(index)}
              activeOpacity={0.7}
            />
          ))}

          {/* Animated thumb */}
          <Animated.View
            style={[
              styles.thumb,
              {
                width: thumbSize,
                height: thumbSize,
                borderRadius: thumbSize / 2,
                transform: [{ translateX: thumbPosition }],
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
};
