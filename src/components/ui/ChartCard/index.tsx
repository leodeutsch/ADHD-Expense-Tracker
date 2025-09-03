import React from "react";
import { Dimensions, Text, View } from "react-native";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { theme } from "../../../utils/theme";
import { GlassCard } from "../GlassCard";
import { Icon, IconName } from "../Icon";
import { createStyles } from "./styles";

const { width } = Dimensions.get("window");
const chartWidth = width - theme.spacing.md * 4; // Accounting for padding

interface ChartCardProps {
  title: string;
  subtitle?: string;
  icon: IconName;
  children: React.ReactNode;
}

export const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  icon,
  children,
}) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);

  return (
    <GlassCard style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <Icon name={icon} size={20} color={currentTheme.colors.primary} />
          <View style={styles.titleText}>
            <Text
              style={[styles.title, { color: currentTheme.colors.textPrimary }]}
            >
              {title}
            </Text>
            {subtitle && (
              <Text
                style={[
                  styles.subtitle,
                  { color: currentTheme.colors.textSecondary },
                ]}
              >
                {subtitle}
              </Text>
            )}
          </View>
        </View>
      </View>
      <View style={styles.content}>{children}</View>
    </GlassCard>
  );
};

export { chartWidth };
