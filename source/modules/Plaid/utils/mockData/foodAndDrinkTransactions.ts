/**
 * Mock Food & Drink Transactions
 */

import { Transaction } from '../../types';

export const foodAndDrinkTransactions: Transaction[] = [
  {
    transactionId: "txn_001",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -45.80,
    date: new Date().toISOString(),
    name: "STARBUCKS STORE #12345",
    merchantName: "Starbucks",
    category: "FOOD_AND_DRINK",
    subcategory: ["Restaurants", "Coffee Shop"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "123 Main St",
      city: "New York",
      region: "NY",
      postalCode: "10001",
      country: "US",
      lat: 40.7128,
      lon: -74.0060
    },
    personalFinanceCategory: {
      primary: "FOOD_AND_DRINK",
      detailed: "FOOD_AND_DRINK_COFFEE"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "45.80",
    categoryString: "Food & Drink"
  },
  {
    transactionId: "txn_008",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -89.75,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    name: "WHOLE FOODS MARKET",
    merchantName: "Whole Foods",
    category: "FOOD_AND_DRINK",
    subcategory: ["Groceries"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "456 Park Ave",
      city: "New York",
      region: "NY",
      postalCode: "10022",
      country: "US",
      lat: 40.7614,
      lon: -73.9776
    },
    personalFinanceCategory: {
      primary: "FOOD_AND_DRINK",
      detailed: "FOOD_AND_DRINK_GROCERIES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "89.75",
    categoryString: "Groceries"
  },
  {
    transactionId: "txn_015",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -67.20,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    name: "CHIPOTLE MEXICAN GRILL",
    merchantName: "Chipotle",
    category: "FOOD_AND_DRINK",
    subcategory: ["Restaurants", "Fast Food"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "789 Broadway",
      city: "New York",
      region: "NY",
      postalCode: "10003",
      country: "US",
      lat: 40.7282,
      lon: -73.9942
    },
    personalFinanceCategory: {
      primary: "FOOD_AND_DRINK",
      detailed: "FOOD_AND_DRINK_RESTAURANTS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "67.20",
    categoryString: "Restaurants"
  }
];


