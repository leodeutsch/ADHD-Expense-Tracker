import React, { useState } from "react";
import { Animated, Text, TouchableOpacity, View } from "react-native";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { createStyles } from "./styles";

interface ColorCardProps {
  color: string;
  label: string;
  onPress: () => void;
  isDefault?: boolean;
}

export const ColorCard: React.FC<ColorCardProps> = ({
  color,
  label,
  onPress,
  isDefault,
}) => {
  const theme = useTheme();
  const styles = useStyles(createStyles);
  const [scale] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    if (!theme.reducedMotion) {
      Animated.spring(scale, {
        toValue: 0.96,
        useNativeDriver: true,
      }).start();
    }
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.animatedView,
          {
            transform: [{ scale }],
            shadowColor: color,
          },
        ]}
      >
        <View style={styles.cardBackground}>
          <View
            style={[
              styles.colorRectangle,
              {
                backgroundColor: color,
                shadowColor: color,
              },
            ]}
          />
          <View style={styles.textContainer}>
            <Text style={styles.label}>{isDefault ? "Default" : label}</Text>
          </View>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};
