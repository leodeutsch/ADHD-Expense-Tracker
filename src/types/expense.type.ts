export interface Expense {
  id: string;
  title: string;
  amount: number;
  currency: string;
  category: string;
  description?: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}
