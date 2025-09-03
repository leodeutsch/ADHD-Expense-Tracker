import React from "react";
import { View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { theme } from "../../../utils/theme";
import { chartWidth } from "../ChartCard";
import { createStyles } from "./styles";

interface TrendData {
  month: string;
  amount: number;
}

interface TrendChartProps {
  data: TrendData[];
  color?: string;
}

export const TrendChart: React.FC<TrendChartProps> = ({
  data,
  color = theme.colors.primary,
}) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const animationProgress = useSharedValue(0);
  const maxAmount = Math.max(...data.map((item) => item.amount));
  const chartHeight = 120;

  React.useEffect(() => {
    animationProgress.value = withDelay(400, withTiming(1, { duration: 1200 }));
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const TrendBar: React.FC<{ item: TrendData; index: number }> = ({
    item,
    index,
  }) => {
    const barHeight = (item.amount / maxAmount) * chartHeight;
    const barWidth = (chartWidth - 60) / data.length - 8;

    const animatedBarStyle = useAnimatedStyle(() => {
      const height = interpolate(
        animationProgress.value,
        [0, 1],
        [0, barHeight]
      );

      return {
        height: withTiming(height, { duration: 800 }),
      };
    });

    const animatedTextStyle = useAnimatedStyle(() => {
      return {
        opacity: withDelay(
          600 + index * 100,
          withTiming(animationProgress.value, { duration: 500 })
        ),
      };
    });

    return (
      <View style={[styles.barWrapper, { width: barWidth }]}>
        <View style={styles.barContainer}>
          <Animated.View
            style={[styles.bar, { backgroundColor: color }, animatedBarStyle]}
          />
        </View>
        <Animated.Text
          style={[
            styles.monthLabel,
            { color: currentTheme.colors.textTertiary },
            animatedTextStyle,
          ]}
        >
          {item.month}
        </Animated.Text>
        <Animated.Text
          style={[
            styles.amountLabel,
            { color: currentTheme.colors.textSecondary },
            animatedTextStyle,
          ]}
        >
          {formatCurrency(item.amount)}
        </Animated.Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.chart}>
        {data.map((item, index) => (
          <TrendBar key={item.month} item={item} index={index} />
        ))}
      </View>
    </View>
  );
};
