/**
 * Mock Bills & Utilities Transactions
 */

import { Transaction } from '../../types';

export const billsAndUtilitiesTransactions: Transaction[] = [
  {
    transactionId: "txn_005",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -85.00,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    name: "VERIZON WIRELESS",
    merchantName: "Verizon",
    category: "PHONE",
    subcategory: ["Mobile Phone"],
    pending: false,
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
      primary: "GENERAL_SERVICES",
      detailed: "GENERAL_SERVICES_PHONE"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "85.00",
    categoryString: "Phone"
  },
  {
    transactionId: "txn_010",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -120.00,
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    name: "CONSOLIDATED EDISON",
    merchantName: "Con Edison",
    category: "UTILITIES",
    subcategory: ["Electric"],
    pending: false,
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
      primary: "UTILITIES",
      detailed: "UTILITIES_ELECTRIC"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "120.00",
    categoryString: "Utilities"
  },
  {
    transactionId: "txn_016",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -1250.00,
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    name: "RENT PAYMENT - ABC PROPERTIES",
    merchantName: "ABC Properties",
    category: "RENT",
    subcategory: ["Rent"],
    pending: false,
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
      primary: "RENT_AND_UTILITIES",
      detailed: "RENT_AND_UTILITIES_RENT"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "1250.00",
    categoryString: "Rent"
  }
];


