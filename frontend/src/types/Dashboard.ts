import type { Expense } from "./Expense";

export interface Dashboard {
    totalExpense: number;
    monthlyExpense: number;
    totalTransactions: number;
    totalCategories: number;
    recentExpenses?: Expense[];
}