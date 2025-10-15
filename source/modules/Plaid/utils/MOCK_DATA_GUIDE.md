# Mock Transaction Data Guide

## Overview
This guide explains how to use the mock transaction data for testing the enhanced transaction UI.

## Mock Data File
**Location:** `source/modules/Plaid/utils/mockTransactions.ts`

## Features Tested

### ✅ Transaction Types
- **20 diverse transactions** covering all categories
- Income transactions (Payroll, Refunds)
- Expense transactions (Shopping, Food, Travel, etc.)
- Pending transactions (for status indicator testing)
- Duplicate transactions (for duplicate detection testing)

### ✅ Categories Covered
1. **Food & Drink** - Starbucks, Whole Foods, Chipotle, Panera Bread
2. **Shopping** - Amazon, Target, Best Buy
3. **Transportation** - Shell Gas, Uber
4. **Travel** - United Airlines, Marriott Hotels
5. **Entertainment** - Netflix, Spotify
6. **Bills & Utilities** - Electric Company, Internet Service
7. **Transfer** - Bank Transfers
8. **Income** - Payroll Deposits, Refunds

### ✅ Testing Scenarios
- **Date Grouping** - Transactions spread across 9 days (Today, Yesterday, 3-9 days ago)
- **Pending Status** - Transaction `txn_002` and `txn_013_duplicate` are pending
- **Duplicate Detection** - `txn_001` and `txn_013_duplicate` are intentional duplicates
- **Payment Channels** - Online, In Store, and Other
- **Merchant Names** - Real-world examples
- **Location Data** - Some with full addresses, some without

## How to Use

### Enable Mock Data (Testing)
In `AccountDetailsScreen.tsx`, set `useMockData={true}`:

```typescript
<TransactionsList 
  itemId={data?.itemId}
  onViewAllPress={handleViewAllTransactions} 
  maxTransactions={10}
  useMockData={true}  // ✅ TESTING MODE
/>
```

### Disable Mock Data (Production)
For production, set `useMockData={false}` or remove it (defaults to false):

```typescript
<TransactionsList 
  itemId={data?.itemId}
  onViewAllPress={handleViewAllTransactions} 
  maxTransactions={10}
  useMockData={false}  // ✅ PRODUCTION MODE
/>
```

## Expected UI Behavior with Mock Data

### 1. Date Grouping
You should see transactions grouped under:
- **Today** (4 transactions)
- **Yesterday** (3 transactions)
- Various other dates

### 2. Pending Badge
- Transaction "Amazon.com" should show **orange "Pending" badge**
- Duplicate Starbucks transaction should show pending badge

### 3. Duplicate Detection
- Should see **duplicate alert banner** at the top
- Two Starbucks transactions should have **orange duplicate warning badges**
- Similarity score should be displayed (90%+ match)

### 4. Category Icons
Each transaction should display appropriate icons:
- ☕ Coffee cup - Starbucks
- 🛒 Shopping cart - Amazon, Target, Best Buy
- ⛽ Gas pump - Shell
- ✈️ Airplane - United Airlines
- 🏨 Hotel - Marriott
- 💳 Card - General payments
- 💰 Money - Income transactions

### 5. Color Coding
- **Red amounts** - Expenses (negative transactions)
- **Green amounts** - Income (positive transactions)

### 6. Payment Channels
- 🌐 Web icon - Online purchases
- 🏪 Store icon - In-store purchases
- 💵 Cash icon - Other

## Customizing Mock Data

To add your own test transactions, edit `mockTransactions.ts`:

```typescript
{
  transactionId: "txn_custom",
  accountId: "Vx938dR36XHLvLk7qyxosLpGeAGgPkc9ye8z8",
  amount: -100.00,  // Negative = expense, Positive = income
  date: new Date().toISOString(),
  name: "Your Merchant Name",
  merchantName: "Merchant",
  category: "CATEGORY_NAME",
  subcategory: ["Subcategory"],
  pending: false,  // Set true to show pending badge
  paymentChannel: "online",  // "online", "in store", "other"
  location: { /* location data */ },
  personalFinanceCategory: {
    primary: "PRIMARY_CATEGORY",
    detailed: "DETAILED_CATEGORY"
  },
  isExpense: true,  // true for expenses, false for income
  isIncome: false,
  formattedAmount: "100.00",
  categoryString: "Category Display Name"
}
```

## Testing Checklist

Use this checklist to verify all features work correctly:

- [ ] Transactions grouped by date (Today, Yesterday, etc.)
- [ ] Date badges show correct transaction count
- [ ] Pending badge visible on pending transactions (orange color)
- [ ] Duplicate alert banner appears at top
- [ ] Duplicate badges on similar transactions with similarity %
- [ ] Category icons display correctly for each category
- [ ] Payment channel icons show properly
- [ ] Amounts color-coded (Red = expense, Green = income)
- [ ] Pull-to-refresh works
- [ ] "View All Transactions" button appears if more than 10 transactions
- [ ] Clicking transaction opens (console log for now)
- [ ] Empty state shows when no transactions
- [ ] Loading state shows during fetch
- [ ] Error state shows with retry button

## Switch Back to Production

**IMPORTANT:** Before deploying to production, change:

```typescript
useMockData={true}  // Change to false or remove
```

## Transaction Count
- **Total Mock Transactions:** 20
- **Default Display:** 10 (can be changed with `maxTransactions` prop)
- **Duplicates:** 2 (txn_001 and txn_013_duplicate)
- **Pending:** 2
- **Income:** 2
- **Expenses:** 18

## Notes
- Mock data uses actual transaction format from Plaid API
- All transaction IDs are unique except duplicates (intentional)
- Dates are dynamically generated relative to current time
- Good for UI testing without backend API calls

