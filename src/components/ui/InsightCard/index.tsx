import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { GlassCard } from "../GlassCard";
import { Icon, IconName } from "../Icon";
import { createStyles } from "./styles";

interface InsightCardProps {
  title: string;
  description: string;
  icon: IconName;
  type: "tip" | "warning" | "success" | "info";
  onPress?: () => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  title,
  description,
  icon,
  type,
  onPress,
}) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const getTypeColor = () => {
    switch (type) {
      case "tip":
        return currentTheme.colors.secondary;
      case "warning":
        return currentTheme.colors.warning;
      case "success":
        return currentTheme.colors.success;
      case "info":
        return currentTheme.colors.info;
      default:
        return currentTheme.colors.primary;
    }
  };

  const getTypeIcon = () => {
    switch (type) {
      case "tip":
        return "lightbulb";
      case "warning":
        return "alert-triangle";
      case "success":
        return "check-circle";
      case "info":
        return "activity";
      default:
        return icon;
    }
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
    opacity.value = withTiming(0.8);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    opacity.value = withTiming(1);
  };

  const typeColor = getTypeColor();
  const typeIcon = getTypeIcon();

  const CardContent = (
    <View style={styles.content}>
      <View style={styles.header}>
        <View
          style={[styles.iconContainer, { backgroundColor: `${typeColor}20` }]}
        >
          <Icon name={typeIcon} size={18} color={typeColor} />
        </View>
        <View style={styles.textContainer}>
          <Text
            style={[styles.title, { color: currentTheme.colors.textPrimary }]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.description,
              { color: currentTheme.colors.textSecondary },
            ]}
          >
            {description}
          </Text>
        </View>
        {onPress && (
          <Icon
            name="chevron-right"
            size={16}
            color={currentTheme.colors.textTertiary}
          />
        )}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <Animated.View style={[styles.container, animatedStyle]}>
        <TouchableOpacity
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
          activeOpacity={1}
        >
          <GlassCard>{CardContent}</GlassCard>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      <GlassCard>{CardContent}</GlassCard>
    </View>
  );
};
