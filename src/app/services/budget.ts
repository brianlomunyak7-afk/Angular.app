import { Injectable, signal, computed } from '@angular/core';

export interface ExpenseRecord {
  id: string;
  title: string;
  amount: number;
  date: string;
}

export interface AllowanceRecord {
  id: string;
  amount: number;
  date: string;
  type: 'Initial' | 'Top-up';
}

@Injectable({ providedIn: 'root' })
export class Budget {
  allowanceRecords = signal<AllowanceRecord[]>([]);
  expenses = signal<ExpenseRecord[]>([]);

  totalAllowance = computed(() =>
    this.allowanceRecords().reduce((sum, record) => sum + record.amount, 0)
  );

  totalSpent = computed(() =>
    this.expenses().reduce((sum, expense) => sum + expense.amount, 0)
  );

  remainingBalance = computed(() =>
    this.totalAllowance() - this.totalSpent()
  );

  addAllowance(amount: number, date: string, type: 'Initial' | 'Top-up') {
    const newRecord: AllowanceRecord = {
      id: crypto.randomUUID(),
      amount,
      date,
      type
    };
    this.allowanceRecords.update(current => [...current, newRecord]);
  }

  addExpense(title: string, amount: number, date: string) {
    const newExpense: ExpenseRecord = {
      id: crypto.randomUUID(),
      title,
      amount,
      date
    };
    this.expenses.update(current => [...current, newExpense]);
  }
}