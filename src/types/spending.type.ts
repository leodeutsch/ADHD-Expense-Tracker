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
