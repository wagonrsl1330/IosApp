
export enum TransactionType {
  INCOME = 'Income',
  EXPENSE = 'Expense',
  INVESTMENT = 'Investment',
}

export interface Category {
  name: string;
  icon: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  date: string; 
  notes?: string;
  isNonLiquid?: boolean;
  isLiability?: boolean;
  goalId?: string; // Optional link to a financial goal
  loanId?: string; // Optional link to a loan repayment
}

export interface Goal {
  id: string;
  name: string;
  icon: string;
  targetAmount: number;
  initialAmount: number; // Starting balance for the goal
  plannedMonthlyAmount: number; // The committed monthly savings amount
  targetDate: string; // Original YYYY-MM format (used as fallback/reference)
}

export interface Loan {
  id: string;
  name: string;
  icon: string;
  principalAmount: number;
  interestRate: number;
  tenureMonths: number;
  emiAmount: number;
  startDate: string; // YYYY-MM-DD
}

export type BudgetFrequency = 'monthly' | 'yearly';

export interface Budget {
  categoryName: string;
  type: TransactionType.EXPENSE | TransactionType.INVESTMENT;
  amount: number; // The amount based on preferred frequency
  frequency: BudgetFrequency;
}

export type Currency = string;
export type DateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY/MM/DD';

export interface Settings {
  currency: Currency;
  dateFormat: DateFormat;
  isAppLockEnabled: boolean;
  connectedAccount: { id: string; name: string | null; email: string | null; } | null;
  showBalanceByDefault: boolean;
  isAutoBackupEnabled: boolean;
}
