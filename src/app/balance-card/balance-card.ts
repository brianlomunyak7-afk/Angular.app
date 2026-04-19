import { Component, inject } from '@angular/core';
import { Budget } from '../services/budget';

@Component({
  selector: 'app-balance-card',
  templateUrl: './balance-card.html',
  styleUrl: './balance-card.css'
})
export class BalanceCard {
  private budgetService = inject(Budget);

  totalAllowance = this.budgetService.totalAllowance;
  totalSpent = this.budgetService.totalSpent;
  remainingBalance = this.budgetService.remainingBalance;
}