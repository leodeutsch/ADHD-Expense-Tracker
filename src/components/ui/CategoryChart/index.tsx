import React from "react";
import { Text, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { CategorySpending } from "../../../types";
import { chartWidth } from "../ChartCard";
import { createStyles } from "./styles";

interface CategoryChartProps {
  data: CategorySpending[];
}

export const CategoryChart: React.FC<CategoryChartProps> = ({ data }) => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const maxAmount = Math.max(...data.map((item) => item.monthlyTotal));
  const animationProgress = useSharedValue(0);

  React.useEffect(() => {
    animationProgress.value = withDelay(300, withTiming(1, { duration: 1000 }));
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const CategoryBar: React.FC<{ item: CategorySpending; index: number }> = ({
    item,
    index,
  }) => {
    const barWidth = (item.monthlyTotal / maxAmount) * (chartWidth - 100);

    const animatedBarStyle = useAnimatedStyle(() => {
      const width = interpolate(animationProgress.value, [0, 1], [0, barWidth]);

      return {
        width: withTiming(width, { duration: 800 }),
      };
    });

    const animatedTextStyle = useAnimatedStyle(() => {
      return {
        opacity: withDelay(
          500 + index * 100,
          withTiming(animationProgress.value, { duration: 500 })
        ),
      };
    });

    return (
      <View style={styles.barContainer}>
        <View style={styles.barLabel}>
          <View style={styles.categoryInfo}>
            <View
              style={[styles.categoryDot, { backgroundColor: item.color }]}
            />
            <Text
              style={[
                styles.categoryName,
                { color: currentTheme.colors.textPrimary },
              ]}
              numberOfLines={1}
            >
              {item.category}
            </Text>
          </View>
          <Animated.Text
            style={[
              styles.categoryValue,
              { color: currentTheme.colors.textSecondary },
              animatedTextStyle,
            ]}
          >
            {formatCurrency(item.monthlyTotal)}
          </Animated.Text>
        </View>
        <View style={styles.barTrack}>
          <Animated.View
            style={[
              styles.barFill,
              { backgroundColor: item.color },
              animatedBarStyle,
            ]}
          />
        </View>
        <Animated.Text
          style={[
            styles.percentage,
            { color: currentTheme.colors.textTertiary },
            animatedTextStyle,
          ]}
        >
          {item.percentage.toFixed(0)}%
        </Animated.Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {data.map((item, index) => (
        <CategoryBar key={item.category} item={item} index={index} />
      ))}
    </View>
  );
};
