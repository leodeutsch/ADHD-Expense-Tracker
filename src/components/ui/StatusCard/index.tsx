import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { theme } from "../../../utils/theme";
import { GlassCard } from "../GlassCard";
import { Icon, IconName } from "../Icon";
import { styles } from "./styles";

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
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const getStatusColor = () => {
    switch (status) {
      case "success":
        return theme.colors.success;
      case "warning":
        return theme.colors.warning;
      case "danger":
        return theme.colors.danger;
      case "info":
        return theme.colors.info;
      default:
        return theme.colors.primary;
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
        <Text style={[styles.title, { color: theme.colors.textSecondary }]}>
          {title}
        </Text>
      </View>

      <Text style={[styles.value, { color: theme.colors.textPrimary }]}>
        {value}
      </Text>

      {subtitle && (
        <Text style={[styles.subtitle, { color: theme.colors.textTertiary }]}>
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
