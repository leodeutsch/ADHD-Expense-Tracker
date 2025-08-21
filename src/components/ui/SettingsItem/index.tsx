import React from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Icon, IconName } from "../Icon";
import { styles } from "./styles";

interface SettingsItemProps {
  title: string;
  subtitle?: string;
  icon: IconName;
  type?: "toggle" | "action" | "navigation";
  value?: boolean | string;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
  showChevron?: boolean;
  disabled?: boolean;
}

export const SettingsItem: React.FC<SettingsItemProps> = ({
  title,
  subtitle,
  icon,
  type = "action",
  value,
  onPress,
  onToggle,
  showChevron = true,
  disabled = false,
}) => {
  const { colors } = useTheme();

  const handlePress = () => {
    if (disabled) return;
    if (type === "toggle" && onToggle) {
      onToggle(!value);
    } else if (onPress) {
      onPress();
    }
  };

  const dynamicStyles = styles(colors);

  return (
    <TouchableOpacity
      style={[dynamicStyles.container, disabled && dynamicStyles.disabled]}
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <View style={dynamicStyles.leftContent}>
        <View style={dynamicStyles.iconContainer}>
          <Icon name={icon} size={20} color={colors.primary} />
        </View>
        <View style={dynamicStyles.textContainer}>
          <Text style={dynamicStyles.title}>{title}</Text>
          {subtitle && <Text style={dynamicStyles.subtitle}>{subtitle}</Text>}
        </View>
      </View>

      <View style={dynamicStyles.rightContent}>
        {type === "toggle" && (
          <Switch
            value={value as boolean}
            onValueChange={onToggle}
            trackColor={{ false: colors.glassBorder, true: colors.primary }}
            thumbColor={colors.surface}
            disabled={disabled}
          />
        )}
        {type === "navigation" && typeof value === "string" && (
          <Text style={dynamicStyles.valueText}>{value}</Text>
        )}
        {showChevron && type !== "toggle" && (
          <Icon name="chevron-right" size={16} color={colors.textSecondary} />
        )}
      </View>
    </TouchableOpacity>
  );
};
