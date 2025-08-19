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
  View,
} from "react-native";
import Animated, { FadeInLeft, FadeInUp } from "react-native-reanimated";
import { GlassCard } from "../../components/ui/GlassCard";
import { Icon } from "../../components/ui/Icon";
import { StatusCard } from "../../components/ui/StatusCard";
import { useSubscriptionStore } from "../../store/subscriptionStore";
import { theme } from "../../utils/theme";
import { styles } from "./styles";

const { width } = Dimensions.get("window");

export const DashboardScreen: React.FC = () => {
  const { dashboardData, loading, loadSubscriptions, calculateDashboardData } =
    useSubscriptionStore();

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const onRefresh = () => {
    loadSubscriptions();
    calculateDashboardData();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bom dia! ☀️";
    if (hour < 18) return "Boa tarde! 🌤️";
    return "Boa noite! 🌙";
  };

  const getMonthlyStatus = (
    amount: number
  ): "success" | "warning" | "danger" => {
    if (amount <= 100) return "success";
    if (amount <= 300) return "warning";
    return "danger";
  };

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={[
          theme.colors.primary + "15",
          theme.colors.background,
          theme.colors.background,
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
          <Animated.View entering={FadeInUp.delay(100)} style={styles.header}>
            <Text
              style={[styles.greeting, { color: theme.colors.textPrimary }]}
            >
              {getGreeting()}
            </Text>
            <Text
              style={[styles.subtitle, { color: theme.colors.textSecondary }]}
            >
              Aqui está o resumo das suas finanças
            </Text>
          </Animated.View>

          {dashboardData && (
            <>
              {/* Status Cards */}
              <Animated.View
                entering={FadeInUp.delay(200)}
                style={styles.section}
              >
                <View style={styles.statusGrid}>
                  <StatusCard
                    title="Gasto Mensal"
                    value={formatCurrency(dashboardData.monthlyTotal)}
                    status={getMonthlyStatus(dashboardData.monthlyTotal)}
                    icon="credit-card"
                    subtitle={`${dashboardData.totalActiveSubscriptions} assinaturas ativas`}
                  />

                  <StatusCard
                    title="Próximas Cobranças"
                    value={dashboardData.upcomingCharges.length.toString()}
                    status={
                      dashboardData.upcomingCharges.some(
                        (c) => c.urgencyLevel === "URGENT"
                      )
                        ? "danger"
                        : "info"
                    }
                    icon="clock"
                    subtitle="Nos próximos 30 dias"
                  />
                </View>
              </Animated.View>

              {/* Vencendo em Breve */}
              {dashboardData.expiringSoon.length > 0 && (
                <Animated.View
                  entering={FadeInLeft.delay(300)}
                  style={styles.section}
                >
                  <GlassCard>
                    <View style={styles.sectionHeader}>
                      <Icon
                        name="alert-triangle"
                        size={20}
                        color={theme.colors.warning}
                      />
                      <Text
                        style={[
                          styles.sectionTitle,
                          { color: theme.colors.textPrimary },
                        ]}
                      >
                        Vencendo em Breve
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
                                { color: theme.colors.textPrimary },
                              ]}
                            >
                              {subscription.name}
                            </Text>
                            <Text
                              style={[
                                styles.subscriptionDate,
                                { color: theme.colors.textSecondary },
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
                              { color: theme.colors.textPrimary },
                            ]}
                          >
                            {formatCurrency(subscription.price)}
                          </Text>
                        </View>
                      ))}
                  </GlassCard>
                </Animated.View>
              )}

              {/* Breakdown por Categoria */}
              {dashboardData.categoryBreakdown.length > 0 && (
                <Animated.View
                  entering={FadeInLeft.delay(400)}
                  style={styles.section}
                >
                  <GlassCard>
                    <View style={styles.sectionHeader}>
                      <Icon
                        name="pie-chart"
                        size={20}
                        color={theme.colors.info}
                      />
                      <Text
                        style={[
                          styles.sectionTitle,
                          { color: theme.colors.textPrimary },
                        ]}
                      >
                        Gastos por Categoria
                      </Text>
                    </View>

                    {dashboardData.categoryBreakdown
                      .slice(0, 4)
                      .map((category) => (
                        <View
                          key={category.category}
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
                                  { color: theme.colors.textPrimary },
                                ]}
                              >
                                {category.category}
                              </Text>
                              <Text
                                style={[
                                  styles.categoryCount,
                                  { color: theme.colors.textSecondary },
                                ]}
                              >
                                {category.subscriptionCount} assinatura
                                {category.subscriptionCount > 1 ? "s" : ""}
                              </Text>
                            </View>
                          </View>
                          <View style={styles.categoryAmount}>
                            <Text
                              style={[
                                styles.categoryPrice,
                                { color: theme.colors.textPrimary },
                              ]}
                            >
                              {formatCurrency(category.monthlyTotal)}
                            </Text>
                            <Text
                              style={[
                                styles.categoryPercentage,
                                { color: theme.colors.textSecondary },
                              ]}
                            >
                              {category.percentage.toFixed(0)}%
                            </Text>
                          </View>
                        </View>
                      ))}
                  </GlassCard>
                </Animated.View>
              )}

              {/* Insights */}
              {dashboardData.insights.length > 0 && (
                <Animated.View
                  entering={FadeInLeft.delay(500)}
                  style={styles.section}
                >
                  <GlassCard>
                    <View style={styles.sectionHeader}>
                      <Icon
                        name="lightbulb"
                        size={20}
                        color={theme.colors.secondary}
                      />
                      <Text
                        style={[
                          styles.sectionTitle,
                          { color: theme.colors.textPrimary },
                        ]}
                      >
                        Insights
                      </Text>
                    </View>

                    {dashboardData.insights.map((insight, index) => (
                      <View key={index} style={styles.insightItem}>
                        <Icon
                          name="zap"
                          size={16}
                          color={theme.colors.secondary}
                        />
                        <Text
                          style={[
                            styles.insightText,
                            { color: theme.colors.textPrimary },
                          ]}
                        >
                          {insight}
                        </Text>
                      </View>
                    ))}
                  </GlassCard>
                </Animated.View>
              )}
            </>
          )}

          {/* Bottom spacing for tab bar */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};
