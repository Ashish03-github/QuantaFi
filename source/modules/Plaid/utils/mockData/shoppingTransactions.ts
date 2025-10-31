/**
 * Mock Shopping Transactions
 */

import { Transaction } from '../../types';

export const shoppingTransactions: Transaction[] = [
  {
    transactionId: "txn_002",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -125.50,
    date: new Date().toISOString(),
    name: "Amazon.com",
    merchantName: "Amazon",
    category: "GENERAL_MERCHANDISE",
    subcategory: ["Online Shopping"],
    pending: true,
    paymentChannel: "online",
    location: {
      address: null,
      city: null,
      region: null,
      postalCode: null,
      country: "US",
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "GENERAL_MERCHANDISE",
      detailed: "GENERAL_MERCHANDISE_ONLINE_MARKETPLACES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "125.50",
    categoryString: "Shopping"
  },
  {
    transactionId: "txn_009",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -234.99,
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    name: "TARGET STORE #1234",
    merchantName: "Target",
    category: "GENERAL_MERCHANDISE",
    subcategory: ["Department Stores"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "321 5th Ave",
      city: "New York",
      region: "NY",
      postalCode: "10016",
      country: "US",
      lat: 40.7484,
      lon: -73.9857
    },
    personalFinanceCategory: {
      primary: "GENERAL_MERCHANDISE",
      detailed: "GENERAL_MERCHANDISE_DEPARTMENT_STORES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "234.99",
    categoryString: "Shopping"
  },
  {
    transactionId: "txn_020",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -89.99,
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    name: "BEST BUY #12345",
    merchantName: "Best Buy",
    category: "GENERAL_MERCHANDISE",
    subcategory: ["Electronics"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "555 Tech Plaza",
      city: "New York",
      region: "NY",
      postalCode: "10001",
      country: "US",
      lat: 40.7549,
      lon: -73.9840
    },
    personalFinanceCategory: {
      primary: "GENERAL_MERCHANDISE",
      detailed: "GENERAL_MERCHANDISE_ELECTRONICS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "89.99",
    categoryString: "Electronics"
  }
];


