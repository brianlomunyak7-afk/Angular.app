import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Budget } from '../services/budget';
import { BalanceCard } from '../balance-card/balance-card';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, BalanceCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private budgetService = inject(Budget);

  totalAllowance = this.budgetService.totalAllowance;
  allowanceRecords = this.budgetService.allowanceRecords;
  expenses = this.budgetService.expenses;
  
  newAllowanceAmount = 0;
  newAllowanceDate = this.getTodayDate();
  
  topUpAmount = 0;
  topUpDate = this.getTodayDate();
  
  newExpenseTitle = '';
  newExpenseAmount = 0;
  newExpenseDate = this.getTodayDate();

  private getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  onSetAllowance() {
    if (this.newAllowanceAmount > 0 && this.newAllowanceDate) {
      this.budgetService.addAllowance(this.newAllowanceAmount, this.newAllowanceDate, 'Initial');
      this.newAllowanceAmount = 0;
      this.newAllowanceDate = this.getTodayDate();
    }
  }

  onTopUpAllowance() {
    if (this.topUpAmount > 0 && this.topUpDate) {
      this.budgetService.addAllowance(this.topUpAmount, this.topUpDate, 'Top-up');
      this.topUpAmount = 0;
      this.topUpDate = this.getTodayDate();
    }
  }

  onAddExpense() {
    if (this.newExpenseTitle && this.newExpenseAmount > 0 && this.newExpenseDate) {
      this.budgetService.addExpense(this.newExpenseTitle, this.newExpenseAmount, this.newExpenseDate);
      this.newExpenseTitle = '';
      this.newExpenseAmount = 0;
      this.newExpenseDate = this.getTodayDate();
    }
  }
}