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
import Animated, { FadeInLeft, FadeInUp } from "react-native-reanimated";
import { AnimatedSection } from "../../components/ui/AnimatedScreen";
import { GlassCard } from "../../components/ui/GlassCard";
import { Icon } from "../../components/ui/Icon";
import { SubscriptionCard } from "../../components/ui/SubscriptionCard";
import { useStyles } from "../../hooks/useStyles";
import { useTheme } from "../../hooks/useTheme";
import { useSubscriptionStore } from "../../store/subscriptionStore";
import { Subscription } from "../../types";
import { createStyles } from "./styles";

type FilterType = "all" | "active" | "expiring" | "paused";

export const SubscriptionsScreen: React.FC = () => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const { subscriptions, loading, loadSubscriptions, deleteSubscription } =
    useSubscriptionStore();
  const [filter, setFilter] = useState<FilterType>("all");

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const onRefresh = () => {
    loadSubscriptions();
  };

  const getFilteredSubscriptions = (): Subscription[] => {
    switch (filter) {
      case "active":
        return subscriptions.filter((sub) => sub.status === "ACTIVE");
      case "expiring":
        return subscriptions.filter((sub) => {
          if (sub.status !== "ACTIVE") return false;
          const today = new Date();
          const nextCharge = new Date(sub.nextChargeDate);
          const diffDays = Math.ceil(
            (nextCharge.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
          );
          return diffDays <= 7;
        });
      case "paused":
        return subscriptions.filter(
          (sub) => sub.status === "PAUSED" || sub.status === "CANCELLED"
        );
      default:
        return subscriptions;
    }
  };

  const getFilterCount = (filterType: FilterType): number => {
    switch (filterType) {
      case "active":
        return subscriptions.filter((sub) => sub.status === "ACTIVE").length;
      case "expiring":
        return subscriptions.filter((sub) => {
          if (sub.status !== "ACTIVE") return false;
          const today = new Date();
          const nextCharge = new Date(sub.nextChargeDate);
          const diffDays = Math.ceil(
            (nextCharge.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
          );
          return diffDays <= 7;
        }).length;
      case "paused":
        return subscriptions.filter(
          (sub) => sub.status === "PAUSED" || sub.status === "CANCELLED"
        ).length;
      default:
        return subscriptions.length;
    }
  };

  const handleDelete = (subscription: Subscription) => {
    Alert.alert(
      "Excluir Assinatura",
      `Tem certeza que deseja excluir "${subscription.name}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => deleteSubscription(subscription.id),
        },
      ]
    );
  };

  const handleEdit = (subscription: Subscription) => {
    // TODO: Navigate to edit screen
    Alert.alert("Editar", `Editar ${subscription.name} - Em breve!`);
  };

  const handleAdd = () => {
    // TODO: Navigate to add screen
    Alert.alert("Adicionar", "Adicionar nova assinatura - Em breve!");
  };

  const formatTotal = (subscriptions: Subscription[]) => {
    const total = subscriptions
      .filter((sub) => sub.status === "ACTIVE")
      .reduce((sum, sub) => {
        switch (sub.billingCycle) {
          case "WEEKLY":
            return sum + sub.price * 4.33;
          case "MONTHLY":
            return sum + sub.price;
          case "QUARTERLY":
            return sum + sub.price / 3;
          case "YEARLY":
            return sum + sub.price / 12;
          default:
            return sum;
        }
      }, 0);

    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(total);
  };

  const filteredSubscriptions = getFilteredSubscriptions();

  const FilterButton: React.FC<{ filterType: FilterType; label: string }> = ({
    filterType,
    label,
  }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        filter === filterType && styles.filterButtonActive,
      ]}
      onPress={() => setFilter(filterType)}
    >
      <Text
        style={[
          styles.filterText,
          filter === filterType && styles.filterTextActive,
          {
            color:
              filter === filterType
                ? currentTheme.colors.white
                : currentTheme.colors.textSecondary,
          },
        ]}
      >
        {label} ({getFilterCount(filterType)})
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
          <AnimatedSection style={styles.header}>
            <View style={styles.headerContent}>
              <Text
                style={[
                  styles.title,
                  { color: currentTheme.colors.textPrimary },
                ]}
              >
                Assinaturas
              </Text>
              <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                <Icon name="plus" size={24} color={currentTheme.colors.white} />
              </TouchableOpacity>
            </View>
          </AnimatedSection>

          {/* Summary */}
          <AnimatedSection style={styles.section} delay={200}>
            <GlassCard>
              <View style={styles.summaryContent}>
                <View style={styles.summaryMain}>
                  <Text
                    style={[
                      styles.summaryLabel,
                      { color: currentTheme.colors.textSecondary },
                    ]}
                  >
                    Total Mensal
                  </Text>
                  <Text
                    style={[
                      styles.summaryValue,
                      { color: currentTheme.colors.textPrimary },
                    ]}
                  >
                    {formatTotal(subscriptions)}
                  </Text>
                </View>
                <View style={styles.summaryStats}>
                  <View style={styles.statItem}>
                    <Text
                      style={[
                        styles.statValue,
                        { color: currentTheme.colors.success },
                      ]}
                    >
                      {getFilterCount("active")}
                    </Text>
                    <Text
                      style={[
                        styles.statLabel,
                        { color: currentTheme.colors.textTertiary },
                      ]}
                    >
                      Ativas
                    </Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text
                      style={[
                        styles.statValue,
                        { color: currentTheme.colors.warning },
                      ]}
                    >
                      {getFilterCount("expiring")}
                    </Text>
                    <Text
                      style={[
                        styles.statLabel,
                        { color: currentTheme.colors.textTertiary },
                      ]}
                    >
                      Vencendo
                    </Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text
                      style={[
                        styles.statValue,
                        { color: currentTheme.colors.textTertiary },
                      ]}
                    >
                      {getFilterCount("paused")}
                    </Text>
                    <Text
                      style={[
                        styles.statLabel,
                        { color: currentTheme.colors.textTertiary },
                      ]}
                    >
                      Pausadas
                    </Text>
                  </View>
                </View>
              </View>
            </GlassCard>
          </AnimatedSection>

          {/* Filters */}
          <AnimatedSection style={styles.section} delay={300}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersContent}
            >
              <FilterButton filterType="all" label="Todas" />
              <FilterButton filterType="active" label="Ativas" />
              <FilterButton filterType="expiring" label="Vencendo" />
              <FilterButton filterType="paused" label="Pausadas" />
            </ScrollView>
          </AnimatedSection>

          {/* Subscriptions List */}
          <AnimatedSection style={styles.section} delay={400}>
            {filteredSubscriptions.length > 0 ? (
              filteredSubscriptions.map((subscription, index) => (
                <Animated.View
                  key={subscription.id}
                  entering={FadeInLeft.delay(500 + index * 100)}
                >
                  <SubscriptionCard
                    subscription={subscription}
                    onPress={() =>
                      Alert.alert(
                        "Detalhes",
                        `Ver detalhes de ${subscription.name}`
                      )
                    }
                    onEdit={() => handleEdit(subscription)}
                    onDelete={() => handleDelete(subscription)}
                  />
                </Animated.View>
              ))
            ) : (
              <Animated.View entering={FadeInUp.delay(500)}>
                <GlassCard>
                  <View style={styles.emptyContent}>
                    <Icon
                      name="repeat"
                      size={48}
                      color={currentTheme.colors.textTertiary}
                    />
                    <Text
                      style={[
                        styles.emptyTitle,
                        { color: currentTheme.colors.textPrimary },
                      ]}
                    >
                      {filter === "all"
                        ? "Nenhuma assinatura"
                        : "Nenhuma assinatura encontrada"}
                    </Text>
                    <Text
                      style={[
                        styles.emptySubtitle,
                        { color: currentTheme.colors.textSecondary },
                      ]}
                    >
                      {filter === "all"
                        ? "Adicione sua primeira assinatura para começar"
                        : "Altere o filtro para ver outras assinaturas"}
                    </Text>
                    {filter === "all" && (
                      <TouchableOpacity
                        style={styles.emptyButton}
                        onPress={handleAdd}
                      >
                        <Text
                          style={[
                            styles.emptyButtonText,
                            { color: currentTheme.colors.primary },
                          ]}
                        >
                          Adicionar Assinatura
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </GlassCard>
              </Animated.View>
            )}
          </AnimatedSection>

          {/* Bottom spacing for tab bar */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};
