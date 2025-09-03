import AsyncStorage from "@react-native-async-storage/async-storage";
import uuid from "react-native-uuid";
import { create } from "zustand";
import { notificationService } from "../services/NotificationService";
import { DashboardData, Subscription } from "../types";

interface SubscriptionStore {
  subscriptions: Subscription[];
  dashboardData: DashboardData | null;
  loading: boolean;
  notificationsEnabled: boolean;

  // Actions
  addSubscription: (
    subscription: Omit<Subscription, "id" | "createdAt" | "updatedAt">
  ) => Promise<void>;
  updateSubscription: (
    id: string,
    updates: Partial<Subscription>
  ) => Promise<void>;
  deleteSubscription: (id: string) => Promise<void>;
  loadSubscriptions: () => Promise<void>;
  calculateDashboardData: () => void;

  // Notification actions
  initializeNotifications: () => Promise<void>;
  toggleNotifications: (enabled: boolean) => Promise<void>;
  rescheduleAllNotifications: () => Promise<void>;
  testNotification: () => Promise<void>;
}

export const useSubscriptionStore = create<SubscriptionStore>((set, get) => ({
  subscriptions: [],
  dashboardData: null,
  loading: false,
  notificationsEnabled: false,

  initializeNotifications: async () => {
    try {
      await notificationService.initialize();
      const settings = notificationService.getSettings();
      set({ notificationsEnabled: settings.enabled });

      // Reagenda todas as notificações existentes
      const { subscriptions } = get();
      for (const subscription of subscriptions) {
        if (
          subscription.isReminderEnabled &&
          subscription.status === "ACTIVE"
        ) {
          await notificationService.scheduleSubscriptionReminders(subscription);
        }
      }
    } catch (error) {
      console.error("Error initializing notifications:", error);
    }
  },

  toggleNotifications: async (enabled: boolean) => {
    try {
      await notificationService.updateSettings({ enabled });
      set({ notificationsEnabled: enabled });

      if (enabled) {
        // Reagenda todas as notificações
        await get().rescheduleAllNotifications();
      } else {
        // Cancela todas as notificações
        await notificationService.cancelAllNotifications();
      }
    } catch (error) {
      console.error("Error toggling notifications:", error);
    }
  },

  rescheduleAllNotifications: async () => {
    try {
      const { subscriptions } = get();

      // Cancela todas as notificações existentes
      await notificationService.cancelAllNotifications();

      // Reagenda para assinaturas ativas com lembrete habilitado
      for (const subscription of subscriptions) {
        if (
          subscription.isReminderEnabled &&
          subscription.status === "ACTIVE"
        ) {
          await notificationService.scheduleSubscriptionReminders(subscription);
        }
      }
    } catch (error) {
      console.error("Error rescheduling notifications:", error);
    }
  },

  testNotification: async () => {
    try {
      await notificationService.scheduleTestNotification();
    } catch (error) {
      console.error("Error sending test notification:", error);
    }
  },

  addSubscription: async (subscriptionData) => {
    set({ loading: true });

    const newSubscription: Subscription = {
      ...subscriptionData,
      id: uuid.v4() as string,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const currentSubscriptions = get().subscriptions;
    const updatedSubscriptions = [...currentSubscriptions, newSubscription];

    await AsyncStorage.setItem(
      "subscriptions",
      JSON.stringify(updatedSubscriptions)
    );

    set({
      subscriptions: updatedSubscriptions,
      loading: false,
    });

    // Agenda notificações se habilitado
    if (
      newSubscription.isReminderEnabled &&
      newSubscription.status === "ACTIVE"
    ) {
      try {
        await notificationService.scheduleSubscriptionReminders(
          newSubscription
        );
      } catch (error) {
        console.error(
          "Error scheduling notifications for new subscription:",
          error
        );
      }
    }

    get().calculateDashboardData();
  },

  updateSubscription: async (id, updates) => {
    set({ loading: true });

    const currentSubscriptions = get().subscriptions;
    const oldSubscription = currentSubscriptions.find((sub) => sub.id === id);

    const updatedSubscriptions = currentSubscriptions.map((sub) =>
      sub.id === id
        ? { ...sub, ...updates, updatedAt: new Date().toISOString() }
        : sub
    );

    await AsyncStorage.setItem(
      "subscriptions",
      JSON.stringify(updatedSubscriptions)
    );

    set({
      subscriptions: updatedSubscriptions,
      loading: false,
    });

    // Gerencia notificações baseado nas mudanças
    const updatedSubscription = updatedSubscriptions.find(
      (sub) => sub.id === id
    );

    if (updatedSubscription) {
      try {
        // Se mudou configurações de lembrete, data de cobrança ou status
        const reminderChanged =
          oldSubscription?.isReminderEnabled !==
          updatedSubscription.isReminderEnabled;
        const dateChanged =
          oldSubscription?.nextChargeDate !==
          updatedSubscription.nextChargeDate;
        const statusChanged =
          oldSubscription?.status !== updatedSubscription.status;

        if (reminderChanged || dateChanged || statusChanged) {
          // Cancela notificações antigas
          await notificationService.cancelSubscriptionReminders(id);

          // Agenda novas se apropriado
          if (
            updatedSubscription.isReminderEnabled &&
            updatedSubscription.status === "ACTIVE"
          ) {
            await notificationService.scheduleSubscriptionReminders(
              updatedSubscription
            );
          }
        }
      } catch (error) {
        console.error("Error updating notifications for subscription:", error);
      }
    }

    get().calculateDashboardData();
  },

  deleteSubscription: async (id) => {
    set({ loading: true });

    // Cancela notificações antes de deletar
    try {
      await notificationService.cancelSubscriptionReminders(id);
    } catch (error) {
      console.error(
        "Error canceling notifications for deleted subscription:",
        error
      );
    }

    const currentSubscriptions = get().subscriptions;
    const updatedSubscriptions = currentSubscriptions.filter(
      (sub) => sub.id !== id
    );

    await AsyncStorage.setItem(
      "subscriptions",
      JSON.stringify(updatedSubscriptions)
    );

    set({
      subscriptions: updatedSubscriptions,
      loading: false,
    });

    get().calculateDashboardData();
  },

  loadSubscriptions: async () => {
    set({ loading: true });

    try {
      const stored = await AsyncStorage.getItem("subscriptions");
      const subscriptions = stored ? JSON.parse(stored) : [];

      set({ subscriptions, loading: false });
      get().calculateDashboardData();

      // Inicializa notificações após carregar assinaturas
      if (!get().notificationsEnabled) {
        await get().initializeNotifications();
      }
    } catch (error) {
      console.error("Error loading subscriptions:", error);
      set({ subscriptions: [], loading: false });
    }
  },

  calculateDashboardData: () => {
    const { subscriptions } = get();

    const activeSubscriptions = subscriptions.filter(
      (sub) => sub.status === "ACTIVE"
    );

    // Calculate totals
    const monthlyTotal = activeSubscriptions.reduce((total, sub) => {
      switch (sub.billingCycle) {
        case "WEEKLY":
          return total + sub.price * 4.33; // Average weeks per month
        case "MONTHLY":
          return total + sub.price;
        case "QUARTERLY":
          return total + sub.price / 3;
        case "YEARLY":
          return total + sub.price / 12;
        default:
          return total;
      }
    }, 0);

    // Calculate upcoming charges (next 30 days)
    const now = new Date();
    const thirtyDaysFromNow = new Date(
      now.getTime() + 30 * 24 * 60 * 60 * 1000
    );

    const upcomingCharges = activeSubscriptions
      .map((sub) => {
        const chargeDate = new Date(sub.nextChargeDate);
        const daysUntil = Math.ceil(
          (chargeDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
        );

        return {
          subscriptionId: sub.id,
          subscriptionName: sub.name,
          amount: sub.price,
          currency: sub.currency,
          chargeDate: sub.nextChargeDate,
          daysUntilCharge: daysUntil,
          urgencyLevel:
            daysUntil <= 3 ? "URGENT" : daysUntil <= 7 ? "WARNING" : "INFO",
        };
      })
      .filter((charge) => new Date(charge.chargeDate) <= thirtyDaysFromNow)
      .sort((a, b) => a.daysUntilCharge - b.daysUntilCharge);

    // Calculate category breakdown
    const categoryTotals: Record<
      string,
      { total: number; count: number; color: string }
    > = {};

    activeSubscriptions.forEach((sub) => {
      if (!categoryTotals[sub.category]) {
        categoryTotals[sub.category] = { total: 0, count: 0, color: sub.color };
      }

      const monthlyEquivalent = (() => {
        switch (sub.billingCycle) {
          case "WEEKLY":
            return sub.price * 4.33;
          case "MONTHLY":
            return sub.price;
          case "QUARTERLY":
            return sub.price / 3;
          case "YEARLY":
            return sub.price / 12;
          default:
            return sub.price;
        }
      })();

      categoryTotals[sub.category].total += monthlyEquivalent;
      categoryTotals[sub.category].count += 1;
    });

    const categoryBreakdown = Object.entries(categoryTotals).map(
      ([category, data]) => ({
        category,
        monthlyTotal: data.total,
        subscriptionCount: data.count,
        percentage: (data.total / monthlyTotal) * 100,
        color: data.color,
      })
    );

    // Generate insights
    const insights = [];
    if (monthlyTotal > 100) {
      insights.push(
        `Você gasta R$ ${monthlyTotal.toFixed(2)} por mês em assinaturas.`
      );
    }
    if (upcomingCharges.length > 0) {
      insights.push(
        `Você tem ${upcomingCharges.length} cobranças nos próximos 30 dias.`
      );
    }

    const dashboardData: DashboardData = {
      totalActiveSubscriptions: activeSubscriptions.length,
      monthlyTotal,
      yearlyTotal: monthlyTotal * 12,
      expiringSoon: activeSubscriptions.filter((sub) => {
        const daysUntil = Math.ceil(
          (new Date(sub.nextChargeDate).getTime() - now.getTime()) /
            (1000 * 60 * 60 * 24)
        );
        return daysUntil <= 7;
      }),
      upcomingCharges: upcomingCharges as any,
      insights,
      categoryBreakdown,
    };

    set({ dashboardData });
  },
}));
