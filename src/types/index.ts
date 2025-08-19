export interface Subscription {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  billingCycle: "WEEKLY" | "MONTHLY" | "QUARTERLY" | "YEARLY";
  nextChargeDate: string;
  status: "ACTIVE" | "CANCELLED" | "PAUSED" | "EXPIRED";
  category: string;
  websiteUrl?: string;
  cancellationUrl?: string;
  reminderDaysBefore: number;
  isReminderEnabled: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  color: string; // Para visual customizado
}

export interface DashboardData {
  totalActiveSubscriptions: number;
  monthlyTotal: number;
  yearlyTotal: number;
  expiringSoon: Subscription[];
  upcomingCharges: UpcomingCharge[];
  insights: string[];
  categoryBreakdown: CategorySpending[];
}

export interface CategorySpending {
  category: string;
  monthlyTotal: number;
  subscriptionCount: number;
  percentage: number;
  color: string;
}

export interface UpcomingCharge {
  subscriptionId: string;
  subscriptionName: string;
  amount: number;
  currency: string;
  chargeDate: string;
  daysUntilCharge: number;
  urgencyLevel: "URGENT" | "WARNING" | "INFO";
}

// Navigation types
export type RootStackParamList = {
  MainTabs: undefined;
  AddSubscription: undefined;
  SubscriptionDetails: { subscriptionId: string };
  EditSubscription: { subscriptionId: string };
};

export type TabParamList = {
  Dashboard: undefined;
  Subscriptions: undefined;
  Insights: undefined;
  Budget: undefined;
};

export interface TrendData {
  month: string;
  amount: number;
}

export interface InsightItem {
  title: string;
  description: string;
  type: "tip" | "warning" | "success" | "info";
  icon: string;
}
