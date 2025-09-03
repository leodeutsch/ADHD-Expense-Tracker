import AsyncStorage from "@react-native-async-storage/async-storage";
import uuid from "react-native-uuid";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useExpenseStore } from "./expenseStore"; // Para calcular spent
import { useSubscriptionStore } from "./subscriptionStore"; // Para recorrentes

interface Budget {
  id: string;
  category: string;
  monthlyLimit: number;
  alertThreshold: number; // Percentage (0-100) when to alert user
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface BudgetAnalytics {
  totalBudgets: number;
  activeBudgets: number;
  totalBudgetAmount: number;
  totalSpent: number;
  budgetUtilization: number; // Percentage of total budget used
  budgetsOverLimit: Budget[];
  budgetsNearLimit: Budget[]; // Within alert threshold
  categoryBreakdown: {
    category: string;
    budgetAmount: number;
    spentAmount: number;
    remainingAmount: number;
    utilizationPercentage: number;
    status: "UNDER_BUDGET" | "NEAR_LIMIT" | "OVER_BUDGET";
    daysRemainingInMonth: number;
    projectedSpend: number;
  }[];
}

interface BudgetStore {
  budgets: Budget[];
  analytics: BudgetAnalytics | null;
  loading: boolean;

  // Actions
  addBudget: (
    budget: Omit<Budget, "id" | "createdAt" | "updatedAt">
  ) => Promise<void>;
  updateBudget: (
    id: string,
    updates: Partial<Omit<Budget, "id" | "createdAt">>
  ) => Promise<void>;
  deleteBudget: (id: string) => Promise<void>;
  loadBudgets: () => Promise<void>;
  calculateAnalytics: () => void;

  // Utility methods
  getCurrentSpent: (category: string) => number;
  getBudgetStatus: (
    category: string
  ) => "UNDER_BUDGET" | "NEAR_LIMIT" | "OVER_BUDGET" | "NO_BUDGET";
  getRemainingBudget: (category: string) => number;
  getProjectedSpend: (category: string) => number;
}

export const useBudgetStore = create<BudgetStore>()(
  persist(
    (set, get) => ({
      budgets: [],
      analytics: null,
      loading: false,

      addBudget: async (budgetData) => {
        set({ loading: true });

        const newBudget: Budget = {
          ...budgetData,
          id: uuid.v4() as string,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const currentBudgets = get().budgets;
        const updatedBudgets = [...currentBudgets, newBudget];

        try {
          await AsyncStorage.setItem("budgets", JSON.stringify(updatedBudgets));

          set({
            budgets: updatedBudgets,
            loading: false,
          });

          get().calculateAnalytics();
        } catch (error) {
          console.error("Error saving budget:", error);
          set({ loading: false });
        }
      },

      updateBudget: async (id, updates) => {
        set({ loading: true });

        const currentBudgets = get().budgets;
        const updatedBudgets = currentBudgets.map((budget) =>
          budget.id === id
            ? { ...budget, ...updates, updatedAt: new Date().toISOString() }
            : budget
        );

        try {
          await AsyncStorage.setItem("budgets", JSON.stringify(updatedBudgets));

          set({
            budgets: updatedBudgets,
            loading: false,
          });

          get().calculateAnalytics();
        } catch (error) {
          console.error("Error updating budget:", error);
          set({ loading: false });
        }
      },

      deleteBudget: async (id) => {
        set({ loading: true });

        const currentBudgets = get().budgets;
        const updatedBudgets = currentBudgets.filter(
          (budget) => budget.id !== id
        );

        try {
          await AsyncStorage.setItem("budgets", JSON.stringify(updatedBudgets));

          set({
            budgets: updatedBudgets,
            loading: false,
          });

          get().calculateAnalytics();
        } catch (error) {
          console.error("Error deleting budget:", error);
          set({ loading: false });
        }
      },

      loadBudgets: async () => {
        set({ loading: true });

        try {
          const stored = await AsyncStorage.getItem("budgets");
          const budgets = stored ? JSON.parse(stored) : [];

          set({ budgets, loading: false });
          get().calculateAnalytics();
        } catch (error) {
          console.error("Error loading budgets:", error);
          set({ budgets: [], loading: false });
        }
      },

      getCurrentSpent: (category) => {
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

        // Get expenses for current month
        const expenses = useExpenseStore
          .getState()
          .expenses.filter((expense) => {
            const expenseDate = new Date(expense.date);
            return (
              expense.category === category &&
              expenseDate >= startOfMonth &&
              expenseDate <= endOfMonth
            );
          });

        // Get subscription spending for current month
        const subscriptions = useSubscriptionStore
          .getState()
          .subscriptions.filter(
            (sub) => sub.category === category && sub.status === "ACTIVE"
          );

        const expensesTotal = expenses.reduce(
          (sum, expense) => sum + expense.amount,
          0
        );

        // Calculate subscription amount for current month
        const subscriptionTotal = subscriptions.reduce((sum, sub) => {
          switch (sub.billingCycle) {
            case "WEEKLY":
              return sum + sub.price * 4.33; // Average weeks per month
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

        return expensesTotal + subscriptionTotal;
      },

      getBudgetStatus: (category) => {
        const budget = get().budgets.find(
          (b) => b.category === category && b.isActive
        );

        if (!budget) return "NO_BUDGET";

        const spent = get().getCurrentSpent(category);
        const utilization = (spent / budget.monthlyLimit) * 100;

        if (utilization >= 100) return "OVER_BUDGET";
        if (utilization >= budget.alertThreshold) return "NEAR_LIMIT";
        return "UNDER_BUDGET";
      },

      getRemainingBudget: (category) => {
        const budget = get().budgets.find(
          (b) => b.category === category && b.isActive
        );

        if (!budget) return 0;

        const spent = get().getCurrentSpent(category);
        return Math.max(0, budget.monthlyLimit - spent);
      },

      getProjectedSpend: (category) => {
        const now = new Date();
        const daysInMonth = new Date(
          now.getFullYear(),
          now.getMonth() + 1,
          0
        ).getDate();
        const daysPassed = now.getDate();
        const daysRemaining = daysInMonth - daysPassed;

        if (daysRemaining <= 0) return get().getCurrentSpent(category);

        const spent = get().getCurrentSpent(category);
        const dailyAverage = spent / daysPassed;

        return spent + dailyAverage * daysRemaining;
      },

      calculateAnalytics: () => {
        const { budgets } = get();
        const activeBudgets = budgets.filter((budget) => budget.isActive);

        const totalBudgetAmount = activeBudgets.reduce(
          (sum, budget) => sum + budget.monthlyLimit,
          0
        );

        const totalSpent = activeBudgets.reduce(
          (sum, budget) => sum + get().getCurrentSpent(budget.category),
          0
        );

        const budgetUtilization =
          totalBudgetAmount > 0 ? (totalSpent / totalBudgetAmount) * 100 : 0;

        const now = new Date();
        const daysInMonth = new Date(
          now.getFullYear(),
          now.getMonth() + 1,
          0
        ).getDate();
        const daysRemaining = daysInMonth - now.getDate();

        const categoryBreakdown = activeBudgets.map((budget) => {
          const spentAmount = get().getCurrentSpent(budget.category);
          const remainingAmount = Math.max(
            0,
            budget.monthlyLimit - spentAmount
          );
          const utilizationPercentage =
            (spentAmount / budget.monthlyLimit) * 100;
          const projectedSpend = get().getProjectedSpend(budget.category);

          let status: "UNDER_BUDGET" | "NEAR_LIMIT" | "OVER_BUDGET";
          if (utilizationPercentage >= 100) {
            status = "OVER_BUDGET";
          } else if (utilizationPercentage >= budget.alertThreshold) {
            status = "NEAR_LIMIT";
          } else {
            status = "UNDER_BUDGET";
          }

          return {
            category: budget.category,
            budgetAmount: budget.monthlyLimit,
            spentAmount,
            remainingAmount,
            utilizationPercentage,
            status,
            daysRemainingInMonth: Math.max(0, daysRemaining),
            projectedSpend,
          };
        });

        const budgetsOverLimit = activeBudgets.filter((budget) => {
          const spent = get().getCurrentSpent(budget.category);
          return spent > budget.monthlyLimit;
        });

        const budgetsNearLimit = activeBudgets.filter((budget) => {
          const spent = get().getCurrentSpent(budget.category);
          const utilization = (spent / budget.monthlyLimit) * 100;
          return utilization >= budget.alertThreshold && utilization < 100;
        });

        const analytics: BudgetAnalytics = {
          totalBudgets: budgets.length,
          activeBudgets: activeBudgets.length,
          totalBudgetAmount,
          totalSpent,
          budgetUtilization,
          budgetsOverLimit,
          budgetsNearLimit,
          categoryBreakdown,
        };

        set({ analytics });
      },
    }),
    { name: "budget-storage" }
  )
);
