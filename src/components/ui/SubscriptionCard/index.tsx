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
import { Subscription } from "../../../types";
import { GlassCard } from "../GlassCard";
import { Icon } from "../Icon";
import { createStyles } from "./styles";

interface SubscriptionCardProps {
  subscription: Subscription;
  onPress?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  subscription,
  onPress,
  onEdit,
  onDelete,
}) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: currency || "BRL",
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    });
  };

  const getDaysUntilNext = () => {
    const today = new Date();
    const nextCharge = new Date(subscription.nextChargeDate);
    const diffTime = nextCharge.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Vencida";
    if (diffDays === 0) return "Hoje";
    if (diffDays === 1) return "Amanhã";
    return `${diffDays} dias`;
  };

  const getStatusColor = () => {
    switch (subscription.status) {
      case "ACTIVE":
        return currentTheme.colors.success;
      case "PAUSED":
        return currentTheme.colors.warning;
      case "CANCELLED":
        return currentTheme.colors.textTertiary;
      case "EXPIRED":
        return currentTheme.colors.danger;
      default:
        return currentTheme.colors.textTertiary;
    }
  };

  const getUrgencyStyle = () => {
    const daysUntil = getDaysUntilNext();
    if (daysUntil === "Hoje" || daysUntil === "Amanhã") {
      return { color: currentTheme.colors.danger, fontWeight: "700" as const };
    }
    if (typeof daysUntil === "string" && daysUntil.includes("dias")) {
      const days = parseInt(daysUntil);
      if (days <= 3)
        return {
          color: currentTheme.colors.warning,
          fontWeight: "600" as const,
        };
    }
    return { color: currentTheme.colors.textSecondary };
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

  return (
    <Animated.View style={[animatedStyle, styles.container]}>
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        activeOpacity={1}
      >
        <GlassCard>
          <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.leftSection}>
                <View
                  style={[
                    styles.categoryIndicator,
                    { backgroundColor: subscription.color },
                  ]}
                />
                <View style={styles.nameSection}>
                  <Text
                    style={[
                      styles.name,
                      { color: currentTheme.colors.textPrimary },
                    ]}
                    numberOfLines={1}
                  >
                    {subscription.name}
                  </Text>
                  {subscription.description && (
                    <Text
                      style={[
                        styles.description,
                        { color: currentTheme.colors.textSecondary },
                      ]}
                      numberOfLines={1}
                    >
                      {subscription.description}
                    </Text>
                  )}
                </View>
              </View>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: getStatusColor() },
                ]}
              />
            </View>

            {/* Price and billing */}
            <View style={styles.priceSection}>
              <Text
                style={[
                  styles.price,
                  { color: currentTheme.colors.textPrimary },
                ]}
              >
                {formatCurrency(subscription.price, subscription.currency)}
              </Text>
              <Text
                style={[
                  styles.billingCycle,
                  { color: currentTheme.colors.textSecondary },
                ]}
              >
                /{subscription.billingCycle.toLowerCase()}
              </Text>
            </View>

            {/* Next charge */}
            <View style={styles.chargeSection}>
              <View style={styles.chargeInfo}>
                <Icon
                  name="calendar"
                  size={14}
                  color={currentTheme.colors.textTertiary}
                />
                <Text
                  style={[
                    styles.chargeDate,
                    { color: currentTheme.colors.textSecondary },
                  ]}
                >
                  {formatDate(subscription.nextChargeDate)}
                </Text>
              </View>
              <Text style={[styles.daysUntil, getUrgencyStyle()]}>
                {getDaysUntilNext()}
              </Text>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              {onEdit && (
                <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
                  <Icon
                    name="edit"
                    size={16}
                    color={currentTheme.colors.primary}
                  />
                </TouchableOpacity>
              )}
              {onDelete && (
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={onDelete}
                >
                  <Icon
                    name="trash"
                    size={16}
                    color={currentTheme.colors.danger}
                  />
                </TouchableOpacity>
              )}
              <Icon
                name="chevron-right"
                size={16}
                color={currentTheme.colors.textTertiary}
              />
            </View>
          </View>
        </GlassCard>
      </TouchableOpacity>
    </Animated.View>
  );
};
