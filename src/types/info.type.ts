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
