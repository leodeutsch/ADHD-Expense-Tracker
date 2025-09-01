import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { Expense } from "../types/expense.type";

interface ExpenseStats {
  dailyAverage: number;
  weeklyTotal: number;
  monthlyTotal: number;
  topCategory: string;
  streakDays: number;
  totalExpenses: number;
  lastExpenseDate: string | null;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  requirement: number;
  currentProgress: number;
}

interface ExpenseState {
  expenses: Expense[];
  stats: ExpenseStats;
  achievements: Achievement[];

  // Actions
  addExpense: (expense: Omit<Expense, "id" | "createdAt">) => void;
  removeExpense: (id: string) => void;
  updateExpense: (id: string, updates: Partial<Expense>) => void;
  calculateStats: () => void;
  checkAchievements: () => void;
  getRecentExpenses: (days: number) => Expense[];
  getCategoryTotals: () => Record<string, number>;
}

const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_expense",
    title: "gamification.achievement.firstExpense.title",
    description: "gamification.achievement.firstExpense.description",
    icon: "plus-circle",
    requirement: 1,
    currentProgress: 0,
  },
  {
    id: "streak_3",
    title: "gamification.achievement.streak_3.title",
    description: "gamification.achievement.streak_3.description",
    icon: "target",
    requirement: 3,
    currentProgress: 0,
  },
  {
    id: "streak_7",
    title: "gamification.achievement.streak_7.title",
    description: "gamification.achievement.streak_7.description",
    icon: "star",
    requirement: 7,
    currentProgress: 0,
  },
  {
    id: "streak_30",
    title: "gamification.achievement.streak_30.title",
    description: "gamification.achievement.streak_30.description",
    icon: "award",
    requirement: 30,
    currentProgress: 0,
  },
  {
    id: "total_50",
    title: "gamification.achievement.total_50.title",
    description: "gamification.achievement.total_50.description",
    icon: "trending-up",
    requirement: 50,
    currentProgress: 0,
  },
];

export const useExpenseStore = create<ExpenseState>()(
  persist(
    (set, get) => ({
      expenses: [],
      stats: {
        dailyAverage: 0,
        weeklyTotal: 0,
        monthlyTotal: 0,
        topCategory: "",
        streakDays: 0,
        totalExpenses: 0,
        lastExpenseDate: null,
      },
      achievements: DEFAULT_ACHIEVEMENTS,

      addExpense: (expenseData) => {
        const newExpense: Expense = {
          ...expenseData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          expenses: [...state.expenses, newExpense],
        }));

        get().calculateStats();
        get().checkAchievements();
      },

      removeExpense: (id) => {
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        }));

        get().calculateStats();
        get().checkAchievements();
      },

      updateExpense: (id, updates) => {
        set((state) => ({
          expenses: state.expenses.map((expense) =>
            expense.id === id ? { ...expense, ...updates } : expense
          ),
        }));

        get().calculateStats();
      },

      calculateStats: () => {
        const { expenses } = get();
        const now = new Date();

        // Calcular streak de dias consecutivos
        let streakDays = 0;
        const sortedExpenses = [...expenses].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );

        if (sortedExpenses.length > 0) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);

          let checkDate = new Date(today);

          for (let i = 0; i < 365; i++) {
            // Máximo 1 ano
            const hasExpenseOnDate = sortedExpenses.some((expense) => {
              const expenseDate = new Date(expense.createdAt);
              expenseDate.setHours(0, 0, 0, 0);
              return expenseDate.getTime() === checkDate.getTime();
            });

            if (hasExpenseOnDate) {
              streakDays++;
              checkDate.setDate(checkDate.getDate() - 1);
            } else {
              // Se não tem expense hoje, mas tem ontem, ainda conta
              if (i === 0) {
                checkDate.setDate(checkDate.getDate() - 1);
                continue;
              }
              break;
            }
          }
        }

        // Calcular totais
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        const weeklyExpenses = expenses.filter(
          (e) => new Date(e.createdAt) >= weekAgo
        );
        const monthlyExpenses = expenses.filter(
          (e) => new Date(e.createdAt) >= monthAgo
        );

        const weeklyTotal = weeklyExpenses.reduce(
          (sum, e) => sum + e.amount,
          0
        );
        const monthlyTotal = monthlyExpenses.reduce(
          (sum, e) => sum + e.amount,
          0
        );
        const dailyAverage = monthlyTotal / 30;

        // Categoria mais comum
        const categoryTotals = get().getCategoryTotals();
        const topCategory = Object.entries(categoryTotals).reduce(
          (top, [category, total]) =>
            total > categoryTotals[top] ? category : top,
          Object.keys(categoryTotals)[0] || ""
        );

        const lastExpense = sortedExpenses[0];

        set({
          stats: {
            dailyAverage,
            weeklyTotal,
            monthlyTotal,
            topCategory,
            streakDays,
            totalExpenses: expenses.length,
            lastExpenseDate: lastExpense?.createdAt || null,
          },
        });
      },

      checkAchievements: () => {
        const { expenses, stats, achievements } = get();

        const updatedAchievements = achievements.map((achievement) => {
          let currentProgress = 0;
          let shouldUnlock = false;

          switch (achievement.id) {
            case "first_expense":
              currentProgress = Math.min(expenses.length, 1);
              shouldUnlock = expenses.length >= 1;
              break;
            case "streak_3":
              currentProgress = Math.min(stats.streakDays, 3);
              shouldUnlock = stats.streakDays >= 3;
              break;
            case "streak_7":
              currentProgress = Math.min(stats.streakDays, 7);
              shouldUnlock = stats.streakDays >= 7;
              break;
            case "streak_30":
              currentProgress = Math.min(stats.streakDays, 30);
              shouldUnlock = stats.streakDays >= 30;
              break;
            case "total_50":
              currentProgress = Math.min(expenses.length, 50);
              shouldUnlock = expenses.length >= 50;
              break;
          }

          if (shouldUnlock && !achievement.unlockedAt) {
            return {
              ...achievement,
              currentProgress,
              unlockedAt: new Date().toISOString(),
            };
          }

          return {
            ...achievement,
            currentProgress,
          };
        });

        set({ achievements: updatedAchievements });
      },

      getRecentExpenses: (days) => {
        const { expenses } = get();
        const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

        return expenses
          .filter((expense) => new Date(expense.createdAt) >= cutoffDate)
          .sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
      },

      getCategoryTotals: () => {
        const { expenses } = get();
        const totals: Record<string, number> = {};

        expenses.forEach((expense) => {
          totals[expense.category] =
            (totals[expense.category] || 0) + expense.amount;
        });

        return totals;
      },
    }),
    {
      name: "expense-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
