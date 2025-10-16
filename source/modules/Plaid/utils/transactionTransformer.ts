/**
 * Transaction Data Transformer
 * Normalizes API transaction data to match UI requirements
 * Adds missing fields with fallback/dummy data until backend provides them
 */

import { Transaction } from '../types';

/**
 * Normalize transaction name to proper format
 * - Capitalizes first letter of each word
 * - Removes special characters (keeps letters, numbers, spaces, and apostrophes)
 * - Cleans up extra spaces
 * - Expands common abbreviations
 */
const normalizeTransactionName = (name: string): string => {
  if (!name) return 'Unknown Transaction';
  
  // First, expand common abbreviations to full words
  let expanded = name
    .replace(/\bPymnt\b/gi, 'Payment')
    .replace(/\bPymt\b/gi, 'Payment')
    .replace(/\bTrsfr\b/gi, 'Transfer')
    .replace(/\bTrnsfr\b/gi, 'Transfer')
    .replace(/\bIntrst\b/gi, 'Interest')
    .replace(/\bIntst\b/gi, 'Interest')
    .replace(/\bDpst\b/gi, 'Deposit')
    .replace(/\bDeposit\b/gi, 'Deposit')
    .replace(/\bAcct\b/gi, 'Account')
    .replace(/\bSvc\b/gi, 'Service')
    .replace(/\bSrvc\b/gi, 'Service')
    .replace(/\bMthly\b/gi, 'Monthly')
    .replace(/\bWkly\b/gi, 'Weekly')
    .replace(/\bYrly\b/gi, 'Yearly')
    .replace(/\bMgmt\b/gi, 'Management')
    .replace(/\bChk\b/gi, 'Check')
    .replace(/\bCkg\b/gi, 'Checking')
    .replace(/\bSvgs\b/gi, 'Savings')
    .replace(/\bCrdt\b/gi, 'Credit')
    .replace(/\bDbt\b/gi, 'Debit')
    .replace(/\bTxn\b/gi, 'Transaction')
    .replace(/\bRtrn\b/gi, 'Return')
    .replace(/\bRefnd\b/gi, 'Refund')
    .replace(/\bPrch\b/gi, 'Purchase')
    .replace(/\bSubscr\b/gi, 'Subscription')
    .replace(/\bRcpt\b/gi, 'Receipt')
    .replace(/\bInv\b/gi, 'Invoice')
    .replace(/\bBal\b/gi, 'Balance')
    .replace(/\bAvl\b/gi, 'Available')
    .replace(/\bCur\b/gi, 'Current')
    .replace(/\bPrev\b/gi, 'Previous')
    .replace(/\bNxt\b/gi, 'Next')
    .replace(/\bNum\b/gi, 'Number')
    .replace(/\bQty\b/gi, 'Quantity')
    .replace(/\bAmt\b/gi, 'Amount');
  
  // Remove special characters - keep only letters, numbers, spaces, and apostrophes
  // Apostrophes are preserved for words like "McDonald's", "Joe's", etc.
  let cleaned = expanded.replace(/[^a-zA-Z0-9\s']/g, ' ');
  
  // Clean up any apostrophes that are not between letters (e.g., "'test" or "test'")
  cleaned = cleaned.replace(/\s'/g, ' ').replace(/'\s/g, ' ');
  
  // Remove extra spaces
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  
  // Convert to title case (first letter of each word capitalized)
  const titleCase = cleaned
    .toLowerCase()
    .split(' ')
    .map(word => {
      if (word.length === 0) return word;
      // Handle possessives properly (e.g., "mcdonald's" -> "Mcdonald's")
      if (word.includes("'")) {
        const parts = word.split("'");
        return parts.map((part, index) => {
          if (part.length === 0) return part;
          // Capitalize first part, keep case for possessive suffix
          if (index === 0) {
            return part.charAt(0).toUpperCase() + part.slice(1);
          }
          return part.toLowerCase();
        }).join("'");
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
  
  return titleCase || 'Unknown Transaction';
};

/**
 * Transform API transaction to include all required UI fields
 * Missing fields are filled with dummy/fallback data
 */
export const transformTransaction = (apiTransaction: Partial<Transaction>): Transaction => {
  // Ensure required fields exist
  const transactionId = apiTransaction.transactionId || `txn_${Date.now()}_${Math.random()}`;
  const accountId = apiTransaction.accountId || '';
  const amount = apiTransaction.amount || 0;
  const date = apiTransaction.date || new Date().toISOString();
  const rawName = apiTransaction.name || 'Unknown Transaction';
  
  // Normalize the transaction name
  const name = normalizeTransactionName(rawName);
  
  // Calculate derived fields
  const isExpense = amount < 0;
  const isIncome = amount > 0;
  const formattedAmount = Math.abs(amount).toFixed(2);
  
  // Fallback for missing merchantName - also normalize it
  const rawMerchantName = apiTransaction.merchantName || rawName || 'Unknown Merchant';
  const merchantName = normalizeTransactionName(rawMerchantName);
  
  // Fallback for missing category
  const category = apiTransaction.category || inferCategoryFromName(name);
  const categoryString = apiTransaction.categoryString || formatCategoryString(category);
  
  // Fallback for missing subcategory
  const subcategory = apiTransaction.subcategory || [categoryString];
  
  // Fallback for missing personal finance category
  const personalFinanceCategory = apiTransaction.personalFinanceCategory || {
    primary: category || 'OTHER',
    detailed: `${category}_GENERAL` || 'OTHER_GENERAL',
  };
  
  // Fallback for missing location
  const location = apiTransaction.location || {
    address: null,
    city: null,
    region: null,
    postalCode: null,
    country: null,
    lat: null,
    lon: null,
  };
  
  // Fallback for payment channel
  const paymentChannel = apiTransaction.paymentChannel || 'other';
  
  // Fallback for pending status
  const pending = apiTransaction.pending ?? false;
  
  return {
    transactionId,
    accountId,
    amount,
    date,
    name,
    merchantName,
    category,
    subcategory,
    pending,
    paymentChannel,
    location,
    personalFinanceCategory,
    isExpense,
    isIncome,
    formattedAmount,
    categoryString,
  };
};

/**
 * Transform an array of transactions
 */
export const transformTransactions = (apiTransactions: Partial<Transaction>[]): Transaction[] => {
  return apiTransactions.map(transformTransaction);
};

/**
 * Infer category from transaction name
 * This is a temporary fallback until the API provides categories
 * Enhanced with comprehensive keyword matching
 * Categories are checked in order of specificity (most specific first)
 */
const inferCategoryFromName = (name: string): string => {
  const nameLower = name.toLowerCase();
  
  // Food & Dining - Comprehensive list (checked first for highest priority)
  if (
    nameLower.includes('food') ||
    nameLower.includes('restaurant') ||
    nameLower.includes('cafe') ||
    nameLower.includes('coffee') ||
    nameLower.includes('starbucks') ||
    nameLower.includes('dunkin') ||
    nameLower.includes('grocery') ||
    nameLower.includes('market') ||
    nameLower.includes('whole foods') ||
    nameLower.includes('safeway') ||
    nameLower.includes('kroger') ||
    nameLower.includes('trader joe') ||
    nameLower.includes('albertsons') ||
    nameLower.includes('publix') ||
    nameLower.includes('aldi') ||
    nameLower.includes('lidl') ||
    // Fast Food Chains
    nameLower.includes('mcdonalds') ||
    nameLower.includes('mcdonald') ||
    nameLower.includes('burger king') ||
    nameLower.includes('burger') ||
    nameLower.includes('wendys') ||
    nameLower.includes('wendy') ||
    nameLower.includes('kfc') ||
    nameLower.includes('popeyes') ||
    nameLower.includes('chick fil a') ||
    nameLower.includes('chick-fil-a') ||
    nameLower.includes('chipotle') ||
    nameLower.includes('taco bell') ||
    nameLower.includes('taco') ||
    nameLower.includes('del taco') ||
    nameLower.includes('qdoba') ||
    nameLower.includes('subway') ||
    nameLower.includes('arby') ||
    nameLower.includes('sonic') ||
    nameLower.includes('dairy queen') ||
    nameLower.includes('five guys') ||
    nameLower.includes('shake shack') ||
    nameLower.includes('in-n-out') ||
    nameLower.includes('whataburger') ||
    nameLower.includes('jack in the box') ||
    nameLower.includes('hardees') ||
    nameLower.includes('carls jr') ||
    // Pizza
    nameLower.includes('pizza') ||
    nameLower.includes('dominos') ||
    nameLower.includes('papa john') ||
    nameLower.includes('pizza hut') ||
    nameLower.includes('little caesar') ||
    nameLower.includes('marco') ||
    // Other Food
    nameLower.includes('dining') ||
    nameLower.includes('bakery') ||
    nameLower.includes('deli') ||
    nameLower.includes('bar ') ||
    nameLower.includes('pub ') ||
    nameLower.includes('grill') ||
    nameLower.includes('kitchen') ||
    nameLower.includes('bistro') ||
    nameLower.includes('eatery') ||
    nameLower.includes('diner') ||
    nameLower.includes('buffet') ||
    nameLower.includes('steakhouse') ||
    nameLower.includes('sushi') ||
    nameLower.includes('thai') ||
    nameLower.includes('chinese') ||
    nameLower.includes('mexican') ||
    nameLower.includes('italian') ||
    nameLower.includes('indian') ||
    nameLower.includes('japanese') ||
    nameLower.includes('korean') ||
    nameLower.includes('vietnamese') ||
    nameLower.includes('panera') ||
    nameLower.includes('smoothie') ||
    nameLower.includes('juice') ||
    nameLower.includes('yogurt') ||
    nameLower.includes('donut') ||
    nameLower.includes('bagel') ||
    nameLower.includes('sandwich') ||
    nameLower.includes('salad') ||
    nameLower.includes('catering')
  ) {
    return 'FOOD_AND_DRINK';
  }
  
  // Transportation
  if (
    nameLower.includes('uber') ||
    nameLower.includes('lyft') ||
    nameLower.includes('gas') ||
    nameLower.includes('fuel') ||
    nameLower.includes('shell') ||
    nameLower.includes('chevron') ||
    nameLower.includes('exxon') ||
    nameLower.includes('bp ') ||
    nameLower.includes('mobil') ||
    nameLower.includes('parking') ||
    nameLower.includes('transit') ||
    nameLower.includes('metro') ||
    nameLower.includes('subway') ||
    nameLower.includes('taxi') ||
    nameLower.includes('car wash') ||
    nameLower.includes('auto') ||
    nameLower.includes('vehicle') ||
    nameLower.includes('toll')
  ) {
    return 'TRANSPORTATION';
  }
  
  // Shopping / General Merchandise
  if (
    nameLower.includes('amazon') ||
    nameLower.includes('walmart') ||
    nameLower.includes('target') ||
    nameLower.includes('costco') ||
    nameLower.includes('store') ||
    nameLower.includes('shop') ||
    nameLower.includes('retail') ||
    nameLower.includes('mall') ||
    nameLower.includes('outlet') ||
    nameLower.includes('ebay') ||
    nameLower.includes('etsy')
  ) {
    return 'GENERAL_MERCHANDISE';
  }
  
  // Entertainment
  if (
    nameLower.includes('netflix') ||
    nameLower.includes('spotify') ||
    nameLower.includes('hulu') ||
    nameLower.includes('disney') ||
    nameLower.includes('cinema') ||
    nameLower.includes('theater') ||
    nameLower.includes('theatre') ||
    nameLower.includes('movie') ||
    nameLower.includes('gym') ||
    nameLower.includes('fitness') ||
    nameLower.includes('sport') ||
    nameLower.includes('game') ||
    nameLower.includes('entertainment') ||
    nameLower.includes('concert') ||
    nameLower.includes('ticket')
  ) {
    return 'ENTERTAINMENT';
  }
  
  // Bills & Utilities
  if (
    nameLower.includes('electric') ||
    nameLower.includes('utility') ||
    nameLower.includes('water') ||
    nameLower.includes('internet') ||
    nameLower.includes('phone') ||
    nameLower.includes('mobile') ||
    nameLower.includes('wireless') ||
    nameLower.includes('verizon') ||
    nameLower.includes('att') ||
    nameLower.includes('t-mobile') ||
    nameLower.includes('comcast') ||
    nameLower.includes('spectrum') ||
    nameLower.includes('insurance') ||
    nameLower.includes('bill payment')
  ) {
    return 'UTILITIES';
  }
  
  // Transfer
  if (
    nameLower.includes('transfer') ||
    nameLower.includes('payment') ||
    nameLower.includes('venmo') ||
    nameLower.includes('paypal') ||
    nameLower.includes('zelle') ||
    nameLower.includes('cashapp') ||
    nameLower.includes('cash app')
  ) {
    return 'TRANSFER';
  }
  
  // Travel
  if (
    nameLower.includes('travel') ||
    nameLower.includes('hotel') ||
    nameLower.includes('motel') ||
    nameLower.includes('airbnb') ||
    nameLower.includes('flight') ||
    nameLower.includes('airline') ||
    nameLower.includes('airport') ||
    nameLower.includes('resort') ||
    nameLower.includes('vacation')
  ) {
    return 'TRAVEL';
  }
  
  // Healthcare
  if (
    nameLower.includes('health') ||
    nameLower.includes('medical') ||
    nameLower.includes('pharmacy') ||
    nameLower.includes('cvs') ||
    nameLower.includes('walgreens') ||
    nameLower.includes('doctor') ||
    nameLower.includes('hospital') ||
    nameLower.includes('clinic') ||
    nameLower.includes('dental') ||
    nameLower.includes('dentist')
  ) {
    return 'HEALTHCARE';
  }
  
  // Income - Checked last among major categories to avoid false positives
  // Only matches very specific income-related keywords
  if (
    nameLower.includes('payroll') ||
    nameLower.includes('salary') ||
    nameLower.includes('direct deposit') ||
    nameLower.includes('income') ||
    nameLower.includes('dividend') ||
    (nameLower.includes('deposit') && !nameLower.includes('payment')) ||
    (nameLower.includes('refund') && !nameLower.includes('payment')) ||
    nameLower.includes('reimbursement')
  ) {
    return 'INCOME';
  }
  
  return 'OTHER';
};

/**
 * Format category string for display
 */
const formatCategoryString = (category: string | null): string => {
  if (!category) return 'Other';
  
  return category
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};

/**
 * Validate transaction has all required UI fields
 * Returns validation errors if any
 */
export const validateTransaction = (transaction: Transaction): string[] => {
  const errors: string[] = [];
  
  if (!transaction.transactionId) errors.push('Missing transactionId');
  if (!transaction.accountId) errors.push('Missing accountId');
  if (transaction.amount === undefined || transaction.amount === null) errors.push('Missing amount');
  if (!transaction.date) errors.push('Missing date');
  if (!transaction.name) errors.push('Missing name');
  
  return errors;
};

/**
 * Get missing fields report for a transaction
 * Useful for identifying what data the API is not providing
 */
export const getMissingFieldsReport = (apiTransaction: Partial<Transaction>): string[] => {
  const missingFields: string[] = [];
  
  if (!apiTransaction.merchantName) missingFields.push('merchantName');
  if (!apiTransaction.category) missingFields.push('category');
  if (!apiTransaction.subcategory) missingFields.push('subcategory');
  if (!apiTransaction.personalFinanceCategory) missingFields.push('personalFinanceCategory');
  if (!apiTransaction.location) missingFields.push('location');
  if (!apiTransaction.paymentChannel) missingFields.push('paymentChannel');
  if (apiTransaction.pending === undefined) missingFields.push('pending');
  if (!apiTransaction.categoryString) missingFields.push('categoryString');
  if (!apiTransaction.formattedAmount) missingFields.push('formattedAmount');
  if (apiTransaction.isExpense === undefined) missingFields.push('isExpense');
  if (apiTransaction.isIncome === undefined) missingFields.push('isIncome');
  
  return missingFields;
};

