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
