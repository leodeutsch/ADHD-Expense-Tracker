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

interface StatusCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: IconName;
  status: "success" | "warning" | "danger" | "info";
  onPress?: () => void;
}

export const StatusCard: React.FC<StatusCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  status,
  onPress,
}) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const getStatusColor = () => {
    switch (status) {
      case "success":
        return currentTheme.colors.success;
      case "warning":
        return currentTheme.colors.warning;
      case "danger":
        return currentTheme.colors.danger;
      case "info":
        return currentTheme.colors.info;
      default:
        return currentTheme.colors.primary;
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

  const CardContent = (
    <View style={styles.content}>
      <View style={styles.header}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: `${getStatusColor()}20` },
          ]}
        >
          <Icon name={icon} size={20} color={getStatusColor()} />
        </View>
        <Text
          style={[styles.title, { color: currentTheme.colors.textSecondary }]}
        >
          {title}
        </Text>
      </View>

      <Text style={[styles.value, { color: currentTheme.colors.textPrimary }]}>
        {value}
      </Text>

      {subtitle && (
        <Text
          style={[styles.subtitle, { color: currentTheme.colors.textTertiary }]}
        >
          {subtitle}
        </Text>
      )}
    </View>
  );

  if (onPress) {
    return (
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
          activeOpacity={1}
        >
          <GlassCard style={styles.container}>{CardContent}</GlassCard>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return <GlassCard style={styles.container}>{CardContent}</GlassCard>;
};
