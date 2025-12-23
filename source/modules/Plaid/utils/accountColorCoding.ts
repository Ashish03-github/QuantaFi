/**
 * Account Color Coding Utility
 * Maps account types and subtypes to colors, icons, and backgrounds
 * Following design requirements:
 * - Checking: Green
 * - Savings: Blue (Teal)
 * - Credit: Red
 * - Investment: Orange
 */

export interface AccountColorConfig {
  borderColor: string;
  backgroundColor: string;
  iconColor: string;
  icon: string;
  label: string;
}

export const ACCOUNT_COLORS = {
  // Checking accounts - Green
  checking: {
    borderColor: '#4ED28B',
    backgroundColor: 'rgba(78, 210, 139, 0.1)',
    iconColor: '#4ED28B',
    icon: 'checkbook',
    label: 'Checking',
  },
  
  // Savings accounts - Blue/Teal
  savings: {
    borderColor: '#88E1FA',
    backgroundColor: 'rgba(136, 225, 250, 0.1)',
    iconColor: '#88E1FA',
    icon: 'piggy-bank',
    label: 'Savings',
  },
  
  // Credit cards - Red
  credit: {
    borderColor: '#FFAA9B',
    backgroundColor: 'rgba(255, 170, 155, 0.1)',
    iconColor: '#FFAA9B',
    icon: 'credit-card',
    label: 'Credit Card',
  },
  
  // Investment accounts - Orange
  investment: {
    borderColor: '#FF7B01',
    backgroundColor: 'rgba(255, 123, 1, 0.1)',
    iconColor: '#FF7B01',
    icon: 'chart-line',
    label: 'Investment',
  },
  
  // Loan accounts - Purple
  loan: {
    borderColor: '#B794F4',
    backgroundColor: 'rgba(183, 148, 244, 0.1)',
    iconColor: '#B794F4',
    icon: 'file-document',
    label: 'Loan',
  },
  
  // Default/Other - Grey
  default: {
    borderColor: '#DCDCDC',
    backgroundColor: 'rgba(220, 220, 220, 0.1)',
    iconColor: '#DCDCDC',
    icon: 'bank',
    label: 'Account',
  },
};

/**
 * Get color configuration for an account based on type and subtype
 */
export const getAccountColor = (
  type: string,
  subtype?: string,
): AccountColorConfig => {
  const normalizedType = type.toLowerCase();
  const normalizedSubtype = subtype?.toLowerCase() || '';

  // Check subtype first for more specific matching
  if (normalizedSubtype) {
    // Checking account subtypes
    if (
      normalizedSubtype.includes('checking') ||
      normalizedSubtype.includes('current')
    ) {
      return ACCOUNT_COLORS.checking;
    }

    // Savings account subtypes
    if (
      normalizedSubtype.includes('savings') ||
      normalizedSubtype.includes('money market')
    ) {
      return ACCOUNT_COLORS.savings;
    }

    // Credit card subtypes
    if (normalizedSubtype.includes('credit')) {
      return ACCOUNT_COLORS.credit;
    }

    // Investment subtypes
    if (
      normalizedSubtype.includes('401k') ||
      normalizedSubtype.includes('ira') ||
      normalizedSubtype.includes('brokerage') ||
      normalizedSubtype.includes('investment')
    ) {
      return ACCOUNT_COLORS.investment;
    }

    // Loan subtypes
    if (
      normalizedSubtype.includes('loan') ||
      normalizedSubtype.includes('mortgage')
    ) {
      return ACCOUNT_COLORS.loan;
    }
  }

  // Fall back to type matching
  if (normalizedType === 'depository') {
    // For depository, check subtype again
    if (normalizedSubtype.includes('checking')) {
      return ACCOUNT_COLORS.checking;
    }
    if (normalizedSubtype.includes('savings')) {
      return ACCOUNT_COLORS.savings;
    }
    // Default depository to checking
    return ACCOUNT_COLORS.checking;
  }

  if (normalizedType === 'credit') {
    return ACCOUNT_COLORS.credit;
  }

  if (normalizedType === 'investment' || normalizedType === 'brokerage') {
    return ACCOUNT_COLORS.investment;
  }

  if (normalizedType === 'loan' || normalizedType === 'mortgage') {
    return ACCOUNT_COLORS.loan;
  }

  // Default color scheme
  return ACCOUNT_COLORS.default;
};

/**
 * Get icon name based on account type
 */
export const getAccountIcon = (type: string, subtype?: string): string => {
  const config = getAccountColor(type, subtype);
  return config.icon;
};

/**
 * Get formatted account type label
 */
export const getAccountTypeLabel = (type: string, subtype?: string): string => {
  const normalizedSubtype = subtype?.toLowerCase() || '';

  // Map common subtypes to user-friendly labels
  const subtypeLabels: Record<string, string> = {
    checking: 'Checking',
    savings: 'Savings',
    'money market': 'Money Market',
    cd: 'Certificate of Deposit',
    'cash management': 'Cash Management',
    'credit card': 'Credit Card',
    '401k': '401(k)',
    '403b': '403(b)',
    ira: 'IRA',
    roth: 'Roth IRA',
    brokerage: 'Brokerage',
    mortgage: 'Mortgage',
    loan: 'Loan',
    'student loan': 'Student Loan',
    'auto loan': 'Auto Loan',
  };

  if (normalizedSubtype && subtypeLabels[normalizedSubtype]) {
    return subtypeLabels[normalizedSubtype];
  }

  // Capitalize first letter of subtype if available
  if (subtype) {
    return subtype.charAt(0).toUpperCase() + subtype.slice(1);
  }

  // Fall back to type
  return type.charAt(0).toUpperCase() + type.slice(1);
};

/**
 * Check if account type should show credit balance (inverted)
 */
export const isCreditAccount = (type: string, subtype?: string): boolean => {
  const normalizedType = type.toLowerCase();
  const normalizedSubtype = subtype?.toLowerCase() || '';

  return (
    normalizedType === 'credit' ||
    normalizedSubtype.includes('credit') ||
    normalizedType === 'loan' ||
    normalizedSubtype.includes('loan')
  );
};

/**
 * Format balance display based on account type
 */
export const formatAccountBalance = (
  balance: number,
  type: string,
  subtype?: string,
): {formattedBalance: string; isNegative: boolean} => {
  const isCredit = isCreditAccount(type, subtype);

  // For credit accounts, flip the sign for display
  const displayBalance = isCredit ? -balance : balance;
  const isNegative = displayBalance < 0;

  const formattedBalance = `$${Math.abs(displayBalance).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

  return {
    formattedBalance,
    isNegative,
  };
};

export default {
  getAccountColor,
  getAccountIcon,
  getAccountTypeLabel,
  isCreditAccount,
  formatAccountBalance,
  ACCOUNT_COLORS,
};

