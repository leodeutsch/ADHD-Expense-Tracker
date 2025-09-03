import { CategorySpending, UpcomingCharge } from "./spending.type";
import { Subscription } from "./subscription.type";

export interface DashboardData {
  totalActiveSubscriptions: number;
  monthlyTotal: number;
  yearlyTotal: number;
  expiringSoon: Subscription[];
  upcomingCharges: UpcomingCharge[];
  insights: string[];
  categoryBreakdown: CategorySpending[];
}
