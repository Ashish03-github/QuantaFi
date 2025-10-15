/**
 * Duplicate Review Helper Functions
 * Utility functions for formatting and color coding
 */

export const formatCurrency = (amount: number): string => {
  return `$${Math.abs(amount).toFixed(2)}`;
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

export const getSimilarityColor = (
  score: number,
  colors: {
    green: string;
    primaryColor: string;
    orange: string;
    lightRed: string;
  },
): string => {
  if (score >= 90) return colors.green;
  if (score >= 70) return colors.primaryColor;
  if (score >= 50) return colors.orange;
  return colors.lightRed;
};

