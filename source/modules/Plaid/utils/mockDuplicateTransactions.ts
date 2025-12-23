/**
 * Mock Duplicate Transactions Data
 * Used when API is not implemented or returns an error
 */

import {DuplicateMatch} from './duplicateDetection';
import {Transaction} from '../types';

// Create mock duplicate transaction pairs
const createMockDuplicatePair = (
  txn1: Transaction,
  txn2: Transaction,
  similarityScore: number,
  matchType: 'exact' | 'high' | 'medium' | 'low',
  matchReasons: string[],
): DuplicateMatch => ({
  transaction1: txn1,
  transaction2: txn2,
  similarityScore,
  matchType,
  matchReasons,
});

// Mock transactions that will be duplicates
const mockTxn1: Transaction = {
  transactionId: 'dup_txn_001',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: -45.80,
  date: new Date().toISOString(),
  name: 'STARBUCKS STORE #12345',
  merchantName: 'Starbucks',
  category: 'FOOD_AND_DRINK',
  subcategory: ['Restaurants', 'Coffee Shop'],
  pending: false,
  paymentChannel: 'in store',
  location: {
    address: '123 Main St',
    city: 'New York',
    region: 'NY',
    postalCode: '10001',
    country: 'US',
    lat: 40.7128,
    lon: -74.0060,
  },
  personalFinanceCategory: {
    primary: 'FOOD_AND_DRINK',
    detailed: 'FOOD_AND_DRINK_COFFEE',
  },
  isExpense: true,
  isIncome: false,
  formattedAmount: '45.80',
  categoryString: 'Food & Drink',
};

const mockTxn2: Transaction = {
  transactionId: 'dup_txn_002',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: -45.80,
  date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  name: 'STARBUCKS STORE #12345',
  merchantName: 'Starbucks',
  category: 'FOOD_AND_DRINK',
  subcategory: ['Restaurants', 'Coffee Shop'],
  pending: true, // One is pending
  paymentChannel: 'in store',
  location: {
    address: '123 Main St',
    city: 'New York',
    region: 'NY',
    postalCode: '10001',
    country: 'US',
    lat: 40.7128,
    lon: -74.0060,
  },
  personalFinanceCategory: {
    primary: 'FOOD_AND_DRINK',
    detailed: 'FOOD_AND_DRINK_COFFEE',
  },
  isExpense: true,
  isIncome: false,
  formattedAmount: '45.80',
  categoryString: 'Food & Drink',
};

const mockTxn3: Transaction = {
  transactionId: 'dup_txn_003',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: -125.50,
  date: new Date().toISOString(),
  name: 'Amazon.com',
  merchantName: 'Amazon',
  category: 'GENERAL_MERCHANDISE',
  subcategory: ['Online Shopping'],
  pending: false,
  paymentChannel: 'online',
  location: {
    address: null,
    city: null,
    region: null,
    postalCode: null,
    country: 'US',
    lat: null,
    lon: null,
  },
  personalFinanceCategory: {
    primary: 'GENERAL_MERCHANDISE',
    detailed: 'GENERAL_MERCHANDISE_ONLINE_MARKETPLACES',
  },
  isExpense: true,
  isIncome: false,
  formattedAmount: '125.50',
  categoryString: 'Shopping',
};

const mockTxn4: Transaction = {
  transactionId: 'dup_txn_004',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: -125.50,
  date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
  name: 'Amazon.com',
  merchantName: 'Amazon',
  category: 'GENERAL_MERCHANDISE',
  subcategory: ['Online Shopping'],
  pending: false,
  paymentChannel: 'online',
  location: {
    address: null,
    city: null,
    region: null,
    postalCode: null,
    country: 'US',
    lat: null,
    lon: null,
  },
  personalFinanceCategory: {
    primary: 'GENERAL_MERCHANDISE',
    detailed: 'GENERAL_MERCHANDISE_ONLINE_MARKETPLACES',
  },
  isExpense: true,
  isIncome: false,
  formattedAmount: '125.50',
  categoryString: 'Shopping',
};

const mockTxn5: Transaction = {
  transactionId: 'dup_txn_005',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: 2500.0,
  date: new Date().toISOString(),
  name: 'PAYROLL DEPOSIT - ACME CORP',
  merchantName: 'ACME Corporation',
  category: 'INCOME',
  subcategory: ['Payroll'],
  pending: false,
  paymentChannel: 'other',
  location: {
    address: null,
    city: null,
    region: null,
    postalCode: null,
    country: null,
    lat: null,
    lon: null,
  },
  personalFinanceCategory: {
    primary: 'INCOME',
    detailed: 'INCOME_WAGES',
  },
  isExpense: false,
  isIncome: true,
  formattedAmount: '2500.00',
  categoryString: 'Income',
};

const mockTxn6: Transaction = {
  transactionId: 'dup_txn_006',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: 2500.0,
  date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days ago
  name: 'PAYROLL DEPOSIT - ACME CORP',
  merchantName: 'ACME Corporation',
  category: 'INCOME',
  subcategory: ['Payroll'],
  pending: false,
  paymentChannel: 'other',
  location: {
    address: null,
    city: null,
    region: null,
    postalCode: null,
    country: null,
    lat: null,
    lon: null,
  },
  personalFinanceCategory: {
    primary: 'INCOME',
    detailed: 'INCOME_WAGES',
  },
  isExpense: false,
  isIncome: true,
  formattedAmount: '2500.00',
  categoryString: 'Income',
};

const mockTxn7: Transaction = {
  transactionId: 'dup_txn_007',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: -89.50,
  date: new Date('2025-10-12').toISOString(), // October 12, 2025
  name: 'WHOLE FOODS MARKET #123',
  merchantName: 'Whole Foods',
  category: 'FOOD_AND_DRINK',
  subcategory: ['Groceries'],
  pending: false,
  paymentChannel: 'in store',
  location: {
    address: '789 Broadway',
    city: 'New York',
    region: 'NY',
    postalCode: '10003',
    country: 'US',
    lat: 40.7282,
    lon: -73.9942,
  },
  personalFinanceCategory: {
    primary: 'FOOD_AND_DRINK',
    detailed: 'FOOD_AND_DRINK_GROCERIES',
  },
  isExpense: true,
  isIncome: false,
  formattedAmount: '89.50',
  categoryString: 'Groceries',
};

const mockTxn8: Transaction = {
  transactionId: 'dup_txn_008',
  accountId: 'Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8',
  amount: -89.50,
  date: new Date('2025-10-12T14:30:00').toISOString(), // October 12, 2025, different time
  name: 'WHOLE FOODS MARKET #123',
  merchantName: 'Whole Foods',
  category: 'FOOD_AND_DRINK',
  subcategory: ['Groceries'],
  pending: true, // One is pending
  paymentChannel: 'in store',
  location: {
    address: '789 Broadway',
    city: 'New York',
    region: 'NY',
    postalCode: '10003',
    country: 'US',
    lat: 40.7282,
    lon: -73.9942,
  },
  personalFinanceCategory: {
    primary: 'FOOD_AND_DRINK',
    detailed: 'FOOD_AND_DRINK_GROCERIES',
  },
  isExpense: true,
  isIncome: false,
  formattedAmount: '89.50',
  categoryString: 'Groceries',
};

/**
 * Mock duplicate transactions
 * These are used when the API is not implemented or returns an error
 */
export const mockDuplicateTransactions: DuplicateMatch[] = [
  createMockDuplicatePair(
    mockTxn1,
    mockTxn2,
    95,
    'exact',
    [
      'Same account',
      'Same amount',
      'Same merchant name',
      'Within 48 hours',
      'One transaction is pending',
    ],
  ),
  createMockDuplicatePair(
    mockTxn3,
    mockTxn4,
    85,
    'high',
    ['Same account', 'Same amount', 'Same merchant name', 'Within 48 hours'],
  ),
  createMockDuplicatePair(
    mockTxn5,
    mockTxn6,
    90,
    'exact',
    ['Same account', 'Same amount', 'Same merchant name'],
  ),
  createMockDuplicatePair(
    mockTxn7,
    mockTxn8,
    92,
    'exact',
    [
      'Same account',
      'Same amount',
      'Same merchant name',
      'Same date',
      'One transaction is pending',
    ],
  ),
];

