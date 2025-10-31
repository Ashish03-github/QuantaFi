/**
 * Mock Transaction Data - Barrel Export
 * Combines all mock transaction categories
 */

import { Transaction } from '../../types';
import { foodAndDrinkTransactions } from './foodAndDrinkTransactions';
import { shoppingTransactions } from './shoppingTransactions';
import { incomeTransactions } from './incomeTransactions';
import { billsAndUtilitiesTransactions } from './billsAndUtilitiesTransactions';
import { transportationTransactions } from './transportationTransactions';
import { entertainmentTransactions } from './entertainmentTransactions';

/**
 * Combined mock transactions from all categories
 */
export const mockTransactions: Transaction[] = [
  ...incomeTransactions,
  ...foodAndDrinkTransactions,
  ...shoppingTransactions,
  ...billsAndUtilitiesTransactions,
  ...transportationTransactions,
  ...entertainmentTransactions,
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

/**
 * Export individual categories for specific testing needs
 */
export {
  foodAndDrinkTransactions,
  shoppingTransactions,
  incomeTransactions,
  billsAndUtilitiesTransactions,
  transportationTransactions,
  entertainmentTransactions,
};

/**
 * Utility function to get transactions by category
 */
export const getTransactionsByCategory = (category: string): Transaction[] => {
  return mockTransactions.filter(t => t.category === category);
};

/**
 * Utility function to get transactions by account
 */
export const getTransactionsByAccount = (accountId: string): Transaction[] => {
  return mockTransactions.filter(t => t.accountId === accountId);
};

/**
 * Utility function to get pending transactions
 */
export const getPendingTransactions = (): Transaction[] => {
  return mockTransactions.filter(t => t.pending);
};

/**
 * Utility function to get income transactions
 */
export const getIncomeTransactions = (): Transaction[] => {
  return mockTransactions.filter(t => t.isIncome);
};

/**
 * Utility function to get expense transactions
 */
export const getExpenseTransactions = (): Transaction[] => {
  return mockTransactions.filter(t => t.isExpense);
};


