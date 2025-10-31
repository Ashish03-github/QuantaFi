/**
 * Mock Entertainment Transactions
 */

import { Transaction } from '../../types';

export const entertainmentTransactions: Transaction[] = [
  {
    transactionId: "txn_007",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -15.99,
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    name: "NETFLIX SUBSCRIPTION",
    merchantName: "Netflix",
    category: "ENTERTAINMENT",
    subcategory: ["Streaming Services"],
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
      primary: "ENTERTAINMENT",
      detailed: "ENTERTAINMENT_TV_AND_MOVIES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "15.99",
    categoryString: "Entertainment"
  },
  {
    transactionId: "txn_013",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -45.00,
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    name: "AMC THEATRES",
    merchantName: "AMC",
    category: "ENTERTAINMENT",
    subcategory: ["Movies"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "456 Cinema Blvd",
      city: "New York",
      region: "NY",
      postalCode: "10001",
      country: "US",
      lat: 40.7580,
      lon: -73.9855
    },
    personalFinanceCategory: {
      primary: "ENTERTAINMENT",
      detailed: "ENTERTAINMENT_TV_AND_MOVIES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "45.00",
    categoryString: "Movies"
  },
  {
    transactionId: "txn_021",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -9.99,
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    name: "SPOTIFY SUBSCRIPTION",
    merchantName: "Spotify",
    category: "ENTERTAINMENT",
    subcategory: ["Music Streaming"],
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
      primary: "ENTERTAINMENT",
      detailed: "ENTERTAINMENT_MUSIC_AND_AUDIO"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "9.99",
    categoryString: "Music"
  }
];


