import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import {
  Dimensions,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AnimatedSection } from "../../components/ui/AnimatedScreen";
import { FocusToggle } from "../../components/ui/FocusToggle";
import { GamificationCard } from "../../components/ui/GamificationCard";
import { GlassCard } from "../../components/ui/GlassCard";
import { Icon } from "../../components/ui/Icon";
import { NotificationSettingsCard } from "../../components/ui/NotificationSettingsCard";
import { StatusCard } from "../../components/ui/StatusCard";
import { useFocus } from "../../contexts/FocusContext";
import { useStyles } from "../../hooks/useStyles";
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from "../../hooks/useTranslation";
import { useExpenseStore } from "../../store/expenseStore";
import { useSettingsStore } from "../../store/settingsStore";
import { useSubscriptionStore } from "../../store/subscriptionStore";
import { RootStackParamList } from "../../types";
import { createStyles } from "./styles";

type DashboardNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const { width } = Dimensions.get("window");

export const DashboardScreen: React.FC = () => {
  const { isFocusMode } = useFocus();
  const { isGamificationEnabled } = useSettingsStore();
  const { t } = useTranslation();
  const styles = useStyles(createStyles);
  const currentTheme = useTheme();
  const navigation = useNavigation<DashboardNavigationProp>();

  // Subscription Store
  const {
    dashboardData,
    loading: subscriptionLoading,
    loadSubscriptions,
    calculateDashboardData,
  } = useSubscriptionStore();

  // Expense Store
  const {
    stats: expenseStats,
    calculateStats,
    getRecentExpenses,
    getCategoryTotals,
  } = useExpenseStore();

  useEffect(() => {
    const initializeData = async () => {
      await loadSubscriptions();
      calculateStats();
    };

    initializeData();
  }, []);

  const onRefresh = () => {
    loadSubscriptions();
    calculateDashboardData();
    calculateStats();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t("dashboard.morning");
    if (hour < 18) return t("dashboard.afternoon");
    return t("dashboard.night");
  };

  const getMonthlyStatus = (
    amount: number
  ): "success" | "warning" | "danger" => {
    if (amount <= 100) return "success";
    if (amount <= 300) return "warning";
    return "danger";
  };

  const focusColors = isFocusMode
    ? {
        primary: "#6B73FF",
        background: currentTheme.colors.background,
        gradient: [
          currentTheme.colors.textTertiary + "15",
          currentTheme.colors.background,
          currentTheme.colors.background,
        ],
      }
    : {
        primary: currentTheme.colors.primary,
        background: currentTheme.colors.background,
        gradient: [
          currentTheme.colors.primary + "15",
          currentTheme.colors.background,
          currentTheme.colors.background,
        ],
      };

  const recentExpenses = getRecentExpenses(7);
  const expenseCategoryTotals = getCategoryTotals();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: currentTheme.colors.background },
      ]}
    >
      {/* Background Gradient */}
      <LinearGradient
        colors={[
          focusColors.gradient[0],
          focusColors.gradient[1],
          focusColors.gradient[2],
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={subscriptionLoading}
              onRefresh={onRefresh}
            />
          }
          showsVerticalScrollIndicator={false}
        >
          {/* Header with Focus Toggle */}
          <AnimatedSection style={styles.header} delay={10}>
            <View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <Text
                  style={[
                    styles.greeting,
                    {
                      color: isFocusMode
                        ? focusColors.primary
                        : currentTheme.colors.textPrimary,
                    },
                  ]}
                >
                  {getGreeting()}
                </Text>

                <TouchableOpacity
                  style={styles.settingsButton}
                  onPress={() => {
                    navigation.navigate("Settings");
                  }}
                >
                  <Icon
                    name="ellipsis"
                    size={24}
                    color={
                      isFocusMode
                        ? focusColors.primary
                        : currentTheme.colors.textSecondary
                    }
                  />
                </TouchableOpacity>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text
                  style={[
                    styles.subtitle,
                    { color: currentTheme.colors.textSecondary },
                  ]}
                >
                  {isFocusMode
                    ? t("dashboard.focusMode")
                    : t("dashboard.resume")}
                </Text>
                <FocusToggle />
              </View>
            </View>
          </AnimatedSection>

          {/* Gamification Card - Always visible for motivation */}
          {isGamificationEnabled && (
            <AnimatedSection delay={100}>
              <GamificationCard />
            </AnimatedSection>
          )}

          {/* Only show detailed sections if not in focus mode */}
          {!isFocusMode && (
            <>
              {dashboardData && (
                <>
                  {/* Status Cards */}
                  <AnimatedSection style={styles.section} delay={200}>
                    <View style={styles.statusGrid}>
                      <StatusCard
                        title={t("dashboard.monthlySpending")}
                        value={formatCurrency(
                          dashboardData.monthlyTotal + expenseStats.monthlyTotal
                        )}
                        status={getMonthlyStatus(
                          dashboardData.monthlyTotal + expenseStats.monthlyTotal
                        )}
                        icon="credit-card"
                        subtitle={t("dashboard.subscriptionsAndExpenses", {
                          subscriptions: dashboardData.totalActiveSubscriptions,
                          expenses: expenseStats.totalExpenses,
                        })}
                      />

                      <StatusCard
                        title={t("dashboard.upcomingCharges")}
                        value={dashboardData.upcomingCharges.length.toString()}
                        status={
                          dashboardData.upcomingCharges.some(
                            (c) => c.urgencyLevel === "URGENT"
                          )
                            ? "danger"
                            : "info"
                        }
                        icon="clock"
                        subtitle={t("dashboard.upcomingChargesIn30Days")}
                      />
                    </View>
                  </AnimatedSection>

                  {/* Recent Expenses */}
                  {recentExpenses.length > 0 && (
                    <AnimatedSection style={styles.section} delay={300}>
                      <GlassCard>
                        <View style={styles.sectionHeader}>
                          <Icon
                            name="activity"
                            size={20}
                            color={currentTheme.colors.info}
                          />
                          <Text
                            style={[
                              styles.sectionTitle,
                              { color: currentTheme.colors.textPrimary },
                            ]}
                          >
                            {t("dashboard.recentExpenses")}
                          </Text>
                        </View>

                        {recentExpenses.slice(0, 3).map((expense) => (
                          <View
                            key={expense.id}
                            style={styles.subscriptionItem}
                          >
                            <View
                              style={[
                                styles.categoryDot,
                                {
                                  backgroundColor:
                                    currentTheme.colors.secondary,
                                },
                              ]}
                            />
                            <View style={styles.subscriptionInfo}>
                              <Text
                                style={[
                                  styles.subscriptionName,
                                  { color: currentTheme.colors.textPrimary },
                                ]}
                              >
                                {expense.description}
                              </Text>
                              <Text
                                style={[
                                  styles.subscriptionDate,
                                  { color: currentTheme.colors.textSecondary },
                                ]}
                              >
                                {format(
                                  new Date(expense.createdAt),
                                  "dd 'de' MMMM",
                                  { locale: ptBR }
                                )}
                              </Text>
                            </View>
                            <Text
                              style={[
                                styles.subscriptionPrice,
                                { color: currentTheme.colors.textPrimary },
                              ]}
                            >
                              {formatCurrency(expense.amount)}
                            </Text>
                          </View>
                        ))}
                      </GlassCard>
                    </AnimatedSection>
                  )}

                  {/* Notification Settings */}
                  <AnimatedSection style={styles.section} delay={400}>
                    <NotificationSettingsCard />
                  </AnimatedSection>

                  {/* Vencendo em Breve */}
                  {dashboardData.expiringSoon.length > 0 && (
                    <AnimatedSection style={styles.section} delay={450}>
                      <GlassCard>
                        <View style={styles.sectionHeader}>
                          <Icon
                            name="alert-triangle"
                            size={20}
                            color={currentTheme.colors.warning}
                          />
                          <Text
                            style={[
                              styles.sectionTitle,
                              { color: currentTheme.colors.textPrimary },
                            ]}
                          >
                            {t("dashboard.expiringSoon")}
                          </Text>
                        </View>

                        {dashboardData.expiringSoon
                          .slice(0, 3)
                          .map((subscription) => (
                            <View
                              key={subscription.id}
                              style={styles.subscriptionItem}
                            >
                              <View
                                style={[
                                  styles.categoryDot,
                                  { backgroundColor: subscription.color },
                                ]}
                              />
                              <View style={styles.subscriptionInfo}>
                                <Text
                                  style={[
                                    styles.subscriptionName,
                                    { color: currentTheme.colors.textPrimary },
                                  ]}
                                >
                                  {subscription.name}
                                </Text>
                                <Text
                                  style={[
                                    styles.subscriptionDate,
                                    {
                                      color: currentTheme.colors.textSecondary,
                                    },
                                  ]}
                                >
                                  {format(
                                    new Date(subscription.nextChargeDate),
                                    "dd 'de' MMMM",
                                    { locale: ptBR }
                                  )}
                                </Text>
                              </View>
                              <Text
                                style={[
                                  styles.subscriptionPrice,
                                  { color: currentTheme.colors.textPrimary },
                                ]}
                              >
                                {formatCurrency(subscription.price)}
                              </Text>
                            </View>
                          ))}
                      </GlassCard>
                    </AnimatedSection>
                  )}

                  {/* Combined Category Breakdown */}
                  {(dashboardData.categoryBreakdown.length > 0 ||
                    Object.keys(expenseCategoryTotals).length > 0) && (
                    <AnimatedSection style={styles.section} delay={450}>
                      <GlassCard>
                        <View style={styles.sectionHeader}>
                          <Icon
                            name="pie-chart"
                            size={20}
                            color={currentTheme.colors.info}
                          />
                          <Text
                            style={[
                              styles.sectionTitle,
                              { color: currentTheme.colors.textPrimary },
                            ]}
                          >
                            {t("dashboard.categorySpending")}
                          </Text>
                        </View>

                        {/* Subscription Categories */}
                        {dashboardData.categoryBreakdown
                          .slice(0, 2)
                          .map((category) => (
                            <View
                              key={`sub-${category.category}`}
                              style={styles.categoryItem}
                            >
                              <View style={styles.categoryInfo}>
                                <View
                                  style={[
                                    styles.categoryColor,
                                    { backgroundColor: category.color },
                                  ]}
                                />
                                <View>
                                  <Text
                                    style={[
                                      styles.categoryName,
                                      {
                                        color: currentTheme.colors.textPrimary,
                                      },
                                    ]}
                                  >
                                    {category.category} (
                                    {t("dashboard.subscriptions")})
                                  </Text>
                                  <Text
                                    style={[
                                      styles.categoryCount,
                                      {
                                        color:
                                          currentTheme.colors.textSecondary,
                                      },
                                    ]}
                                  >
                                    {t("dashboard.subscriptionCount", {
                                      count: category.subscriptionCount,
                                    })}
                                  </Text>
                                </View>
                              </View>
                              <View style={styles.categoryAmount}>
                                <Text
                                  style={[
                                    styles.categoryPrice,
                                    { color: currentTheme.colors.textPrimary },
                                  ]}
                                >
                                  {formatCurrency(category.monthlyTotal)}
                                </Text>
                                <Text
                                  style={[
                                    styles.categoryPercentage,
                                    {
                                      color: currentTheme.colors.textSecondary,
                                    },
                                  ]}
                                >
                                  {category.percentage.toFixed(0)}%
                                </Text>
                              </View>
                            </View>
                          ))}

                        {/* Expense Categories */}
                        {Object.entries(expenseCategoryTotals)
                          .slice(0, 2)
                          .map(([category, total]) => (
                            <View
                              key={`exp-${category}`}
                              style={styles.categoryItem}
                            >
                              <View style={styles.categoryInfo}>
                                <View
                                  style={[
                                    styles.categoryColor,
                                    {
                                      backgroundColor:
                                        currentTheme.colors.secondary,
                                    },
                                  ]}
                                />
                                <View>
                                  <Text
                                    style={[
                                      styles.categoryName,
                                      {
                                        color: currentTheme.colors.textPrimary,
                                      },
                                    ]}
                                  >
                                    {category} ({t("dashboard.expenses")})
                                  </Text>
                                  <Text
                                    style={[
                                      styles.categoryCount,
                                      {
                                        color:
                                          currentTheme.colors.textSecondary,
                                      },
                                    ]}
                                  >
                                    {t("dashboard.last30Days")}
                                  </Text>
                                </View>
                              </View>
                              <View style={styles.categoryAmount}>
                                <Text
                                  style={[
                                    styles.categoryPrice,
                                    { color: currentTheme.colors.textPrimary },
                                  ]}
                                >
                                  {formatCurrency(total)}
                                </Text>
                              </View>
                            </View>
                          ))}
                      </GlassCard>
                    </AnimatedSection>
                  )}

                  {/* Insights */}
                  {dashboardData.insights.length > 0 && (
                    <AnimatedSection style={styles.section} delay={500}>
                      <GlassCard>
                        <View style={styles.sectionHeader}>
                          <Icon
                            name="lightbulb"
                            size={20}
                            color={currentTheme.colors.secondary}
                          />
                          <Text
                            style={[
                              styles.sectionTitle,
                              { color: currentTheme.colors.textPrimary },
                            ]}
                          >
                            {t("dashboard.insights")}
                          </Text>
                        </View>

                        {dashboardData.insights.map((insight, index) => (
                          <View key={index} style={styles.insightItem}>
                            <Icon
                              name="zap"
                              size={16}
                              color={currentTheme.colors.secondary}
                            />
                            <Text
                              style={[
                                styles.insightText,
                                { color: currentTheme.colors.textPrimary },
                              ]}
                            >
                              {insight}
                            </Text>
                          </View>
                        ))}

                        {/* Expense Insights */}
                        {expenseStats.totalExpenses > 0 && (
                          <View style={styles.insightItem}>
                            <Icon
                              name="trending-up"
                              size={16}
                              color={currentTheme.colors.info}
                            />
                            <Text
                              style={[
                                styles.insightText,
                                { color: currentTheme.colors.textPrimary },
                              ]}
                            >
                              {t("dashboard.expenseInsight", {
                                count: expenseStats.totalExpenses,
                                expenseText: t("dashboard.expenseCount", {
                                  count: expenseStats.totalExpenses,
                                }),
                                streak: expenseStats.streakDays,
                                dayText: t("dashboard.dayStreak", {
                                  count: expenseStats.streakDays,
                                }),
                              })}
                            </Text>
                          </View>
                        )}
                      </GlassCard>
                    </AnimatedSection>
                  )}
                </>
              )}
            </>
          )}

          {/* Focus Mode Message */}
          {isFocusMode && (
            <AnimatedSection style={styles.section} delay={300}>
              <GlassCard style={styles.section}>
                <Icon name="target" size={32} color={focusColors.primary} />
                <Text
                  style={[styles.sectionTitle, { color: focusColors.primary }]}
                >
                  {t("dashboard.focusModeActivated")}
                </Text>
                <Text
                  style={[
                    styles.insightText,
                    { color: currentTheme.colors.textSecondary },
                  ]}
                >
                  {t("dashboard.focusModeMessage")}
                </Text>
              </GlassCard>
            </AnimatedSection>
          )}

          {/* Bottom spacing for tab bar */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};
