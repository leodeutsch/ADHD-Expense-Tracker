import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import {
  Alert,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AnimatedSection } from "../../components/ui/AnimatedScreen";
import { CategoryChart } from "../../components/ui/CategoryChart";
import { ChartCard } from "../../components/ui/ChartCard";
import { GlassCard } from "../../components/ui/GlassCard";
import { Icon } from "../../components/ui/Icon";
import { InsightCard } from "../../components/ui/InsightCard";
import { StatusCard } from "../../components/ui/StatusCard";
import { TrendChart } from "../../components/ui/TrendChart";
import { useStyles } from "../../hooks/useStyles";
import { useTheme } from "../../hooks/useTheme";
import { useTranslation } from "../../hooks/useTranslation";
import { useSubscriptionStore } from "../../store/subscriptionStore";
import { createStyles } from "./styles";

type PeriodType = "3m" | "6m" | "12m";

export const InsightsScreen: React.FC = () => {
  const { t } = useTranslation();
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const {
    dashboardData,
    subscriptions,
    loading,
    loadSubscriptions,
    calculateDashboardData,
  } = useSubscriptionStore();
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>("6m");

  useEffect(() => {
    loadSubscriptions();
    calculateDashboardData();
  }, []);

  const onRefresh = () => {
    loadSubscriptions();
    calculateDashboardData();
  };

  const getMonthName = (monthIndex: number) => {
    const monthKeys = [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec",
    ];

    return t(`time.months.short.${monthKeys[monthIndex]}`);
  };

  const generateTrendData = (period: PeriodType) => {
    const currentMonth = new Date().getMonth();
    const monthCount = period === "3m" ? 3 : period === "6m" ? 6 : 12;
    const data = [];

    for (let i = monthCount - 1; i >= 0; i--) {
      const monthIndex = (currentMonth - i + 12) % 12;
      const baseAmount = dashboardData?.monthlyTotal || 250;
      const variation = (Math.random() - 0.5) * 100;

      data.push({
        month: getMonthName(monthIndex),
        amount: Math.max(0, baseAmount + variation),
      });
    }

    return data;
  };

  const generateInsights = () => {
    if (!dashboardData) return [];

    const insights = [];

    // Insight sobre gasto total
    if (dashboardData.monthlyTotal > 300) {
      insights.push({
        title: t("highExpenses.title"),
        description: t("highExpenses.description", {
          amount: formatCurrency(dashboardData.monthlyTotal),
        }),
        type: "warning" as const,
        icon: "alert-triangle" as const,
      });
    } else if (dashboardData.monthlyTotal < 100) {
      insights.push({
        title: t("insights.controlledExpenses"),
        description: t("insights.controlledExpensesDescription"),
        type: "success" as const,
        icon: "check-circle" as const,
      });
    }

    // Insight sobre assinaturas vencendo
    if (dashboardData.expiringSoon.length > 0) {
      insights.push({
        title: t("insights.expiringSubscriptions"),
        description: t("insights.expiringSubscriptionsDescription", {
          count: dashboardData.expiringSoon.length,
        }),
        type: "info" as const,
        icon: "clock" as const,
      });
    }

    // Insight sobre categoria dominante
    if (dashboardData.categoryBreakdown.length > 0) {
      const topCategory = dashboardData.categoryBreakdown[0];
      if (topCategory.percentage > 50) {
        insights.push({
          title: t("insights.dominantCategory"),
          description: t("insights.dominantCategoryDescription", {
            category: topCategory.category,
            percentage: topCategory.percentage.toFixed(0),
          }),
          type: "tip" as const,
          icon: "pie-chart" as const,
        });
      }
    }

    // Insight sobre economia
    insights.push({
      title: t("insights.economyTip"),
      description: t("insights.economyTipDescription"),
      type: "tip" as const,
      icon: "lightbulb" as const,
    });

    return insights;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const trendData = generateTrendData(selectedPeriod);
  const insights = generateInsights();
  const averageMonthly =
    trendData.reduce((sum, item) => sum + item.amount, 0) / trendData.length;
  const lastMonth = trendData[trendData.length - 1]?.amount || 0;
  const growth = lastMonth > averageMonthly ? "up" : "down";
  const growthPercentage = Math.abs(
    ((lastMonth - averageMonthly) / averageMonthly) * 100
  );

  const PeriodButton: React.FC<{ period: PeriodType; label: string }> = ({
    period,
    label,
  }) => (
    <TouchableOpacity
      style={[
        styles.periodButton,
        selectedPeriod === period && styles.periodButtonActive,
      ]}
      onPress={() => setSelectedPeriod(period)}
    >
      <Text
        style={[
          styles.periodText,
          selectedPeriod === period && styles.periodTextActive,
          {
            color:
              selectedPeriod === period
                ? currentTheme.colors.white
                : currentTheme.colors.textSecondary,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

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
          currentTheme.colors.primary + "15",
          currentTheme.colors.background,
          currentTheme.colors.background,
        ]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <AnimatedSection delay={50} style={styles.header}>
            <Text
              style={[styles.title, { color: currentTheme.colors.textPrimary }]}
            >
              {t("insights.title")}
            </Text>
            <Text
              style={[
                styles.subtitle,
                { color: currentTheme.colors.textSecondary },
              ]}
            >
              {t("insights.subtitle")}
            </Text>
          </AnimatedSection>

          {/* Key Metrics */}
          <AnimatedSection delay={150} style={styles.section}>
            <View style={styles.metricsGrid}>
              <StatusCard
                title={t("insights.monthlyAverage")}
                value={formatCurrency(averageMonthly)}
                status="info"
                icon="activity"
                subtitle={t("insights.lastPeriod", {
                  period:
                    selectedPeriod === "3m"
                      ? "3"
                      : selectedPeriod === "6m"
                      ? "6"
                      : "12",
                })}
              />

              <StatusCard
                title={
                  growth === "up"
                    ? t("insights.growth")
                    : t("insights.reduction")
                }
                value={`${growthPercentage.toFixed(1)}%`}
                status={growth === "up" ? "warning" : "success"}
                icon={growth === "up" ? "trending-up" : "trending-down"}
                subtitle={t("insights.comparedTo")}
              />
            </View>
          </AnimatedSection>

          {/* Trend Chart */}
          <AnimatedSection delay={250} style={styles.section}>
            <ChartCard
              title={t("insights.spendingTrends")}
              subtitle={t("insights.spendingTrendsSubtitle")}
              icon="activity"
            >
              <View style={styles.periodSelector}>
                <PeriodButton period="3m" label="3M" />
                <PeriodButton period="6m" label="6M" />
                <PeriodButton period="12m" label="12M" />
              </View>
              <TrendChart data={trendData} color={currentTheme.colors.info} />
            </ChartCard>
          </AnimatedSection>

          {/* Category Breakdown */}
          {dashboardData?.categoryBreakdown &&
            dashboardData.categoryBreakdown.length > 0 && (
              <AnimatedSection delay={350} style={styles.section}>
                <ChartCard
                  title={t("insights.expensesByCategory")}
                  subtitle={t("insights.expensesByCategoryDescription")}
                  icon="pie-chart"
                >
                  <CategoryChart data={dashboardData.categoryBreakdown} />
                </ChartCard>
              </AnimatedSection>
            )}

          {/* Insights & Tips */}
          <AnimatedSection delay={450} style={styles.section}>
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
                {t("insights.insightsAndTips")}
              </Text>
            </View>

            {insights.map((insight, index) => (
              <AnimatedSection
                key={`insight-${index}`}
                delay={550 + index * 100}
              >
                <InsightCard
                  title={insight.title}
                  description={insight.description}
                  type={insight.type}
                  icon={insight.icon}
                  onPress={() =>
                    Alert.alert(insight.title, insight.description)
                  }
                />
              </AnimatedSection>
            ))}
          </AnimatedSection>

          {/* Quick Actions */}
          <AnimatedSection delay={650} style={styles.section}>
            <GlassCard>
              <View style={styles.sectionHeader}>
                <Icon
                  name="zap"
                  size={20}
                  color={currentTheme.colors.primary}
                />
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: currentTheme.colors.textPrimary },
                  ]}
                >
                  {t("insights.quickActions")}
                </Text>
              </View>

              <View style={styles.actionsGrid}>
                <TouchableOpacity
                  style={styles.actionItem}
                  onPress={() =>
                    Alert.alert("Exportar", "Exportar relatório - Em breve!")
                  }
                >
                  <Icon
                    name="activity"
                    size={24}
                    color={currentTheme.colors.primary}
                  />
                  <Text
                    style={[
                      styles.actionText,
                      { color: currentTheme.colors.textPrimary },
                    ]}
                  >
                    {t("insights.exportReport")}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.actionItem}
                  onPress={() =>
                    Alert.alert("Metas", "Definir metas - Em breve!")
                  }
                >
                  <Icon
                    name="target"
                    size={24}
                    color={currentTheme.colors.secondary}
                  />
                  <Text
                    style={[
                      styles.actionText,
                      { color: currentTheme.colors.textPrimary },
                    ]}
                  >
                    {t("insights.defineGoals")}
                  </Text>
                </TouchableOpacity>
              </View>
            </GlassCard>
          </AnimatedSection>

          {/* Empty State */}
          {!dashboardData?.totalActiveSubscriptions && (
            <AnimatedSection delay={350}>
              <GlassCard>
                <View style={styles.emptyContent}>
                  <Icon
                    name="bar-chart-3"
                    size={48}
                    color={currentTheme.colors.textTertiary}
                  />
                  <Text
                    style={[
                      styles.emptyTitle,
                      { color: currentTheme.colors.textPrimary },
                    ]}
                  >
                    {t("insights.noData")}
                  </Text>
                  <Text
                    style={[
                      styles.emptySubtitle,
                      { color: currentTheme.colors.textSecondary },
                    ]}
                  >
                    {t("insights.addSomething")}
                  </Text>
                </View>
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
