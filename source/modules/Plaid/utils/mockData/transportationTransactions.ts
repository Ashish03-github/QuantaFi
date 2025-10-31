/**
 * Mock Transportation Transactions
 */

import { Transaction } from '../../types';

export const transportationTransactions: Transaction[] = [
  {
    transactionId: "txn_006",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -55.00,
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    name: "UBER TRIP",
    merchantName: "Uber",
    category: "TRANSPORTATION",
    subcategory: ["Ride Share"],
    pending: false,
    paymentChannel: "online",
    location: {
      address: null,
      city: "New York",
      region: "NY",
      postalCode: null,
      country: "US",
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "TRANSPORTATION",
      detailed: "TRANSPORTATION_TAXIS_AND_RIDE_SHARES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "55.00",
    categoryString: "Transportation"
  },
  {
    transactionId: "txn_012",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -45.00,
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    name: "SHELL GAS STATION",
    merchantName: "Shell",
    category: "TRANSPORTATION",
    subcategory: ["Gas"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "987 Highway 1",
      city: "New York",
      region: "NY",
      postalCode: "10001",
      country: "US",
      lat: 40.7589,
      lon: -73.9851
    },
    personalFinanceCategory: {
      primary: "TRANSPORTATION",
      detailed: "TRANSPORTATION_GAS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "45.00",
    categoryString: "Gas"
  },
  {
    transactionId: "txn_018",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -127.00,
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    name: "MTA NEW YORK CITY TRANSIT",
    merchantName: "MTA",
    category: "TRANSPORTATION",
    subcategory: ["Public Transit"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: null,
      city: "New York",
      region: "NY",
      postalCode: null,
      country: "US",
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "TRANSPORTATION",
      detailed: "TRANSPORTATION_PUBLIC_TRANSIT"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "127.00",
    categoryString: "Public Transit"
  }
];


