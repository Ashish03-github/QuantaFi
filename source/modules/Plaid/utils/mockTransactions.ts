/**
 * Mock Transaction Data for Testing
 * Diverse set of transactions covering all scenarios
 */

import { Transaction } from '../types';

export const mockTransactions: Transaction[] = [
  // Recent transactions (Today)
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
    transactionId: "txn_002",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -125.50,
    date: new Date().toISOString(),
    name: "Amazon.com",
    merchantName: "Amazon",
    category: "GENERAL_MERCHANDISE",
    subcategory: ["Online Shopping"],
    pending: true, // Pending transaction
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

  // Yesterday
  {
    transactionId: "txn_004",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -75.00,
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    name: "SHELL OIL #4567",
    merchantName: "Shell",
    category: "TRANSPORTATION",
    subcategory: ["Gas Stations"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "456 Highway Rd",
      city: "Los Angeles",
      region: "CA",
      postalCode: "90001",
      country: "US",
      lat: 34.0522,
      lon: -118.2437
    },
    personalFinanceCategory: {
      primary: "TRANSPORTATION",
      detailed: "TRANSPORTATION_GAS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "75.00",
    categoryString: "Transportation"
  },
  {
    transactionId: "txn_005",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -89.99,
    date: new Date(Date.now() - 86400000).toISOString(),
    name: "WHOLE FOODS MARKET",
    merchantName: "Whole Foods",
    category: "FOOD_AND_DRINK",
    subcategory: ["Groceries"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "789 Organic Ave",
      city: "Austin",
      region: "TX",
      postalCode: "78701",
      country: "US",
      lat: 30.2672,
      lon: -97.7431
    },
    personalFinanceCategory: {
      primary: "FOOD_AND_DRINK",
      detailed: "FOOD_AND_DRINK_GROCERIES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "89.99",
    categoryString: "Food & Drink"
  },
  {
    transactionId: "txn_006",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -24.99,
    date: new Date(Date.now() - 86400000).toISOString(),
    name: "Netflix Subscription",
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
      country: null,
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "ENTERTAINMENT",
      detailed: "ENTERTAINMENT_TV_AND_MOVIES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "24.99",
    categoryString: "Entertainment"
  },

  // 3 days ago
  {
    transactionId: "txn_007",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -500.00,
    date: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
    name: "United Airlines",
    merchantName: "United Airlines",
    category: "TRAVEL",
    subcategory: ["Airlines"],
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
      primary: "TRAVEL",
      detailed: "TRAVEL_FLIGHTS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "500.00",
    categoryString: "Travel"
  },
  {
    transactionId: "txn_008",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -150.00,
    date: new Date(Date.now() - 259200000).toISOString(),
    name: "MARRIOTT HOTELS",
    merchantName: "Marriott",
    category: "TRAVEL",
    subcategory: ["Hotels"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "100 Hotel Plaza",
      city: "Miami",
      region: "FL",
      postalCode: "33101",
      country: "US",
      lat: 25.7617,
      lon: -80.1918
    },
    personalFinanceCategory: {
      primary: "TRAVEL",
      detailed: "TRAVEL_LODGING"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "150.00",
    categoryString: "Travel"
  },

  // 4 days ago
  {
    transactionId: "txn_009",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -120.00,
    date: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
    name: "ELECTRIC COMPANY",
    merchantName: "City Electric",
    category: "BILLS_AND_UTILITIES",
    subcategory: ["Utilities", "Electric"],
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
      primary: "BILLS_AND_UTILITIES",
      detailed: "BILLS_AND_UTILITIES_ELECTRIC"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "120.00",
    categoryString: "Bills & Utilities"
  },
  {
    transactionId: "txn_010",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -200.00,
    date: new Date(Date.now() - 345600000).toISOString(),
    name: "TARGET STORE #1234",
    merchantName: "Target",
    category: "GENERAL_MERCHANDISE",
    subcategory: ["Shopping", "Retail"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "200 Shopping Center",
      city: "Chicago",
      region: "IL",
      postalCode: "60601",
      country: "US",
      lat: 41.8781,
      lon: -87.6298
    },
    personalFinanceCategory: {
      primary: "GENERAL_MERCHANDISE",
      detailed: "GENERAL_MERCHANDISE_SUPERSTORES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "200.00",
    categoryString: "Shopping"
  },

  // 5 days ago
  {
    transactionId: "txn_011",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -1000.00,
    date: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
    name: "BANK TRANSFER TO SAVINGS",
    merchantName: null,
    category: "TRANSFER",
    subcategory: ["Internal Transfer"],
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
      primary: "TRANSFER_OUT",
      detailed: "TRANSFER_OUT_ACCOUNT_TRANSFER"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "1000.00",
    categoryString: "Transfer"
  },
  {
    transactionId: "txn_012",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -55.00,
    date: new Date(Date.now() - 432000000).toISOString(),
    name: "CHIPOTLE #5678",
    merchantName: "Chipotle",
    category: "FOOD_AND_DRINK",
    subcategory: ["Restaurants", "Fast Food"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "300 Food Court",
      city: "San Francisco",
      region: "CA",
      postalCode: "94102",
      country: "US",
      lat: 37.7749,
      lon: -122.4194
    },
    personalFinanceCategory: {
      primary: "FOOD_AND_DRINK",
      detailed: "FOOD_AND_DRINK_RESTAURANTS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "55.00",
    categoryString: "Food & Drink"
  },

  // DUPLICATE TESTING - Similar transaction to test duplicate detection
  {
    transactionId: "txn_013_duplicate",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -45.80, // Same amount as txn_001
    date: new Date().toISOString(), // Same day
    name: "STARBUCKS #12345", // Slightly different name format
    merchantName: "Starbucks",
    category: "FOOD_AND_DRINK",
    subcategory: ["Restaurants", "Coffee Shop"],
    pending: true, // Different pending status to simulate pending->posted scenario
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

  // Additional diverse transactions
  {
    transactionId: "txn_014",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -35.00,
    date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
    name: "UBER TRIP",
    merchantName: "Uber",
    category: "TRANSPORTATION",
    subcategory: ["Ride Share"],
    pending: false,
    paymentChannel: "online",
    location: {
      address: null,
      city: "Seattle",
      region: "WA",
      postalCode: "98101",
      country: "US",
      lat: 47.6062,
      lon: -122.3321
    },
    personalFinanceCategory: {
      primary: "TRANSPORTATION",
      detailed: "TRANSPORTATION_TAXIS_AND_RIDE_SHARES"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "35.00",
    categoryString: "Transportation"
  },
  {
    transactionId: "txn_015",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -12.99,
    date: new Date(Date.now() - 172800000).toISOString(),
    name: "Spotify Premium",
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
      country: null,
      lat: null,
      lon: null
    },
    personalFinanceCategory: {
      primary: "ENTERTAINMENT",
      detailed: "ENTERTAINMENT_MUSIC_AND_AUDIO"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "12.99",
    categoryString: "Entertainment"
  },
  {
    transactionId: "txn_016",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -250.00,
    date: new Date(Date.now() - 518400000).toISOString(), // 6 days ago
    name: "BEST BUY #9876",
    merchantName: "Best Buy",
    category: "GENERAL_MERCHANDISE",
    subcategory: ["Electronics"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "500 Tech Plaza",
      city: "Boston",
      region: "MA",
      postalCode: "02101",
      country: "US",
      lat: 42.3601,
      lon: -71.0589
    },
    personalFinanceCategory: {
      primary: "GENERAL_MERCHANDISE",
      detailed: "GENERAL_MERCHANDISE_ELECTRONICS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "250.00",
    categoryString: "Shopping"
  },
  {
    transactionId: "txn_017",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: 50.00,
    date: new Date(Date.now() - 604800000).toISOString(), // 7 days ago
    name: "REFUND - AMAZON",
    merchantName: "Amazon",
    category: "GENERAL_MERCHANDISE",
    subcategory: ["Refund"],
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
    formattedAmount: "50.00",
    categoryString: "Income"
  },
  {
    transactionId: "txn_018",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -180.00,
    date: new Date(Date.now() - 604800000).toISOString(),
    name: "INTERNET SERVICE PROVIDER",
    merchantName: "Comcast",
    category: "BILLS_AND_UTILITIES",
    subcategory: ["Internet"],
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
      primary: "BILLS_AND_UTILITIES",
      detailed: "BILLS_AND_UTILITIES_INTERNET_AND_CABLE"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "180.00",
    categoryString: "Bills & Utilities"
  },
  {
    transactionId: "txn_019",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -42.50,
    date: new Date(Date.now() - 691200000).toISOString(), // 8 days ago
    name: "PANERA BREAD",
    merchantName: "Panera Bread",
    category: "FOOD_AND_DRINK",
    subcategory: ["Restaurants"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "600 Bakery Lane",
      city: "Denver",
      region: "CO",
      postalCode: "80201",
      country: "US",
      lat: 39.7392,
      lon: -104.9903
    },
    personalFinanceCategory: {
      primary: "FOOD_AND_DRINK",
      detailed: "FOOD_AND_DRINK_RESTAURANTS"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "42.50",
    categoryString: "Food & Drink"
  },
  {
    transactionId: "txn_020",
    accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
    amount: -95.00,
    date: new Date(Date.now() - 777600000).toISOString(), // 9 days ago
    name: "CAR WASH & DETAIL",
    merchantName: "AutoSpa",
    category: "TRANSPORTATION",
    subcategory: ["Car Wash"],
    pending: false,
    paymentChannel: "in store",
    location: {
      address: "700 Auto Blvd",
      city: "Phoenix",
      region: "AZ",
      postalCode: "85001",
      country: "US",
      lat: 33.4484,
      lon: -112.0740
    },
    personalFinanceCategory: {
      primary: "TRANSPORTATION",
      detailed: "TRANSPORTATION_PARKING"
    },
    isExpense: true,
    isIncome: false,
    formattedAmount: "95.00",
    categoryString: "Transportation"
  }
];

export default mockTransactions;

