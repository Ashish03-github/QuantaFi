/**
 * Mock Income Transactions
 */

import { Transaction } from '../../types';

export const incomeTransactions: Transaction[] = [
  {
    transactionId: "txn_003",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: 2500.00,
    date: new Date().toISOString(),
    name: "PAYROLL DEPOSIT - ACME CORP",
    merchantName: "ACME Corporation",
    category: "INCOME",
    subcategory: ["Payroll"],
    pending: false,
    paymentChannel: "other",
    location: {
      address: null,
      city: null,
      region: null,
      postalCode: null,
      country: null,
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "INCOME",
      detailed: "INCOME_WAGES"
    },
    isExpense: false,
    isIncome: true,
    formattedAmount: "2500.00",
    categoryString: "Income"
  },
  {
    transactionId: "txn_025",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: 2500.00,
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    name: "PAYROLL DEPOSIT - ACME CORP",
    merchantName: "ACME Corporation",
    category: "INCOME",
    subcategory: ["Payroll"],
    pending: false,
    paymentChannel: "other",
    location: {
      address: null,
      city: null,
      region: null,
      postalCode: null,
      country: null,
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "INCOME",
      detailed: "INCOME_WAGES"
    },
    isExpense: false,
    isIncome: true,
    formattedAmount: "2500.00",
    categoryString: "Income"
  },
  {
    transactionId: "txn_030",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: 150.00,
    date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    name: "FREELANCE PAYMENT - CLIENT XYZ",
    merchantName: "Client XYZ",
    category: "INCOME",
    subcategory: ["Freelance"],
    pending: false,
    paymentChannel: "online",
    location: {
      address: null,
      city: null,
      region: null,
      postalCode: null,
      country: null,
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "INCOME",
      detailed: "INCOME_OTHER_INCOME"
    },
    isExpense: false,
    isIncome: true,
    formattedAmount: "150.00",
    categoryString: "Other Income"
  }
];


