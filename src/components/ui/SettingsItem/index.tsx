import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
// import { Switch } from "react-native-paper";
import { useTheme } from "../../../hooks/useTheme";
import { CustomSwitch } from "../CustomSwitch";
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
  isLast?: boolean;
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
  isLast = false,
}) => {
  const currentTheme = useTheme();

  const handlePress = () => {
    if (disabled) return;
    if (type === "toggle" && onToggle) {
      onToggle(!value);
    } else if (onPress) {
      onPress();
    }
  };

  const dynamicStyles = styles(currentTheme);

  return (
    <TouchableOpacity
      style={[
        dynamicStyles.container,
        disabled && dynamicStyles.disabled,
        isLast && { borderBottomWidth: 0 },
      ]}
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <View style={dynamicStyles.leftContent}>
        <View style={dynamicStyles.iconContainer}>
          <Icon name={icon} size={20} color={currentTheme.colors.primary} />
        </View>
        <View style={dynamicStyles.textContainer}>
          <Text style={dynamicStyles.title}>{title}</Text>
          {subtitle && <Text style={dynamicStyles.subtitle}>{subtitle}</Text>}
        </View>
      </View>

      <View style={dynamicStyles.rightContent}>
        {type === "toggle" && (
          <CustomSwitch
            value={value as boolean}
            onValueChange={onToggle}
            trackWidth={52}
            trackHeight={28}
            thumbSize={20}
            disabled={disabled}
          />
        )}
        {type === "navigation" && typeof value === "string" && (
          <Text style={dynamicStyles.valueText}>{value}</Text>
        )}
        {showChevron && type !== "toggle" && (
          <Icon
            name="chevron-right"
            size={16}
            color={currentTheme.colors.textSecondary}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
