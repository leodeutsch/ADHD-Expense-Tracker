import BottomSheet from "@gorhom/bottom-sheet";
import { LinearGradient } from "expo-linear-gradient";
import React, { useRef } from "react";
import {
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ProgressBar } from "react-native-paper";
import { AnimatedSection } from "../../components/ui/AnimatedScreen";
import { GlassCard } from "../../components/ui/GlassCard";
import { Icon } from "../../components/ui/Icon";
import { useStyles } from "../../hooks/useStyles";
import { useTheme } from "../../hooks/useTheme";
import { useBudgetStore } from "../../store/budgetStore";
import { createStyles } from "./styles";

export const BudgetScreen: React.FC = () => {
  const currentTheme = useTheme();
  const styles = useStyles(createStyles);
  const { budgets, addBudget, loadBudgets, getCurrentSpent, loading } =
    useBudgetStore();
  const sheetRef = useRef<BottomSheet>(null);

  const onRefresh = () => {
    loadBudgets();
  };

  const renderBudget = ({ item }: any) => {
    const spent = getCurrentSpent(item.category);
    const progress = spent / item.monthlyLimit;
    const color =
      progress < 0.5
        ? currentTheme.colors.success
        : progress < 0.8
        ? currentTheme.colors.warning
        : currentTheme.colors.danger;

    return (
      <GlassCard style={styles.card}>
        <Text style={styles.cardText}>{item.category}</Text>
        <ProgressBar
          progress={progress}
          color={color}
          style={{ height: 8, borderRadius: 4 }}
        />
        <Text style={styles.cardSubText}>
          Gastado: R${spent.toFixed(2)} / R${item.monthlyLimit}
        </Text>
      </GlassCard>
    );
  };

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
              <Text style={styles.title}>Budgets</Text>
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => sheetRef.current?.expand()}
              >
                <Icon name="plus" size={24} color={currentTheme.colors.white} />
              </TouchableOpacity>
            </View>
          </AnimatedSection>

          {/* Summary */}
          <AnimatedSection style={styles.section} delay={200}>
            {budgets.map((budget) => renderBudget({ item: budget }))}
          </AnimatedSection>

          {/* Bottom spacing for tab bar */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};
