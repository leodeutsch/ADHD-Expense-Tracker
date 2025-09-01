import React, { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useFocus } from "../../../contexts/FocusContext";
import { useStyles } from "../../../hooks/useStyles";
import { useTheme } from "../../../hooks/useTheme";
import { useTranslation } from "../../../hooks/useTranslation";
import { useExpenseStore } from "../../../store/expenseStore";
import { AnimatedSection } from "../AnimatedScreen";
import { GlassCard } from "../GlassCard";
import { Icon } from "../Icon";
import { createStyles } from "./styles";

export const GamificationCard: React.FC = () => {
  const { t } = useTranslation();
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const { stats, achievements } = useExpenseStore();
  const { isFocusMode } = useFocus();

  const cardTranslateY = useSharedValue(0);
  const contentHeight = useSharedValue(0);

  const unlockedAchievements = achievements.filter((a) => a.unlockedAt);
  const nextAchievement = achievements.find((a) => !a.unlockedAt);

  const getStreakEmoji = (days: number) => {
    if (days >= 30) return "🏆";
    if (days >= 14) return "🔥";
    if (days >= 7) return "⭐";
    if (days >= 3) return "💪";
    return "🌱";
  };

  const getStreakMessage = (days: number) => {
    if (days === 0) return t("gamification.startTracking");
    if (days === 1) return t("gamification.goodStart");
    if (days < 7) return t("gamification.keepItUp", { days });
    if (days < 30) return t("gamification.amazing", { days });
    return t("gamification.master", { days });
  };

  useEffect(() => {
    cardTranslateY.value = withSpring(isFocusMode ? 0 : 4, {
      damping: 20,
      stiffness: 200,
    });
    contentHeight.value = withSpring(isFocusMode ? 0 : 320, {
      damping: 20,
      stiffness: 100,
    });
  }, [isFocusMode]);

  const animatedContainerStyle = useAnimatedStyle(() => {
    return { transform: [{ translateY: cardTranslateY.value }] };
  });

  const animatedContentStyle = useAnimatedStyle(() => {
    return { height: contentHeight.value };
  });

  return (
    <AnimatedSection delay={100}>
      <GlassCard style={[styles.container, animatedContentStyle]}>
        {/* Streak Section */}
        <View style={styles.streakSection}>
          <View style={styles.streakHeader}>
            <Text style={styles.emoji}>{getStreakEmoji(stats.streakDays)}</Text>
            <View style={styles.streakInfo}>
              <Text
                style={[
                  styles.streakNumber,
                  { color: currentTheme.colors.primary },
                ]}
              >
                {stats.streakDays}
              </Text>
              <Text
                style={[
                  styles.streakLabel,
                  { color: currentTheme.colors.textSecondary },
                ]}
              >
                {t("gamification.consecutiveDays")}
              </Text>
            </View>
          </View>
          <Text
            style={[
              styles.streakMessage,
              { color: currentTheme.colors.textPrimary },
            ]}
          >
            {getStreakMessage(stats.streakDays)}
          </Text>
        </View>

        {/* Stats Grid */}
        {!isFocusMode && (
          <Animated.View style={animatedContainerStyle}>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Icon
                  name="trending-up"
                  size={16}
                  color={currentTheme.colors.info}
                />
                <Text
                  style={[
                    styles.statValue,
                    { color: currentTheme.colors.textPrimary },
                  ]}
                >
                  {stats.totalExpenses}
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    { color: currentTheme.colors.textSecondary },
                  ]}
                >
                  {t("gamification.total")}
                </Text>
              </View>

              <View style={styles.statItem}>
                <Icon
                  name="calendar"
                  size={16}
                  color={currentTheme.colors.secondary}
                />
                <Text
                  style={[
                    styles.statValue,
                    { color: currentTheme.colors.textPrimary },
                  ]}
                >
                  R${stats.weeklyTotal.toFixed(0)}
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    { color: currentTheme.colors.textSecondary },
                  ]}
                >
                  {t("gamification.thisWeek")}
                </Text>
              </View>

              <View style={styles.statItem}>
                <Icon
                  name="target"
                  size={16}
                  color={currentTheme.colors.warning}
                />
                <Text
                  style={[
                    styles.statValue,
                    { color: currentTheme.colors.textPrimary },
                  ]}
                >
                  {unlockedAchievements.length}
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    { color: currentTheme.colors.textSecondary },
                  ]}
                >
                  {t("gamification.achievements")}
                </Text>
              </View>
            </View>

            {/* Next Achievement */}
            {nextAchievement && (
              <View style={styles.nextAchievement}>
                <View style={styles.achievementHeader}>
                  <Icon
                    name="target"
                    size={14}
                    color={currentTheme.colors.secondary}
                  />
                  <Text
                    style={[
                      styles.nextLabel,
                      { color: currentTheme.colors.textSecondary },
                    ]}
                  >
                    {t("gamification.nextAchievement")}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.achievementTitle,
                    { color: currentTheme.colors.textPrimary },
                  ]}
                >
                  {t(`gamification.achievement.${nextAchievement.id}.title`)}
                </Text>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${
                          (nextAchievement.currentProgress /
                            nextAchievement.requirement) *
                          100
                        }%`,
                        backgroundColor: currentTheme.colors.secondary,
                      },
                    ]}
                  />
                </View>
                <Text
                  style={[
                    styles.progressText,
                    { color: currentTheme.colors.textTertiary },
                  ]}
                >
                  {nextAchievement.currentProgress}/
                  {nextAchievement.requirement}
                </Text>
              </View>
            )}
          </Animated.View>
        )}
      </GlassCard>
    </AnimatedSection>
  );
};
