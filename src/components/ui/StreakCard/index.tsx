import React from "react";
import { Text, View } from "react-native";
import { useExpenseStore } from "../../../store/expenseStore";
import { GlassCard } from "../GlassCard";
import { styles } from "./styles";

export const StreakCard: React.FC = () => {
  const { streakDays } = useExpenseStore();

  const getStreakEmoji = (days: number) => {
    if (days >= 30) return "🏆";
    if (days >= 14) return "🔥";
    if (days >= 7) return "⭐";
    if (days >= 3) return "💪";
    return "🌱";
  };

  const getEncouragement = (days: number) => {
    if (days >= 30) return "Incrível! Você é um mestre das finanças!";
    if (days >= 14) return "Fantástico! Continue assim!";
    if (days >= 7) return "Ótimo progresso! Uma semana inteira!";
    if (days >= 3) return "Muito bem! Você está no caminho certo!";
    return "Começando bem! Todo grande objetivo começa com um passo!";
  };

  return (
    <GlassCard style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.emoji}>{getStreakEmoji(streakDays)}</Text>
        <Text style={styles.streakNumber}>{streakDays}</Text>
        <Text style={styles.streakLabel}>dias consecutivos</Text>
      </View>
      <Text style={styles.encouragement}>{getEncouragement(streakDays)}</Text>
    </GlassCard>
  );
};
