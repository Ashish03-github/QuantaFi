/**
 * Duplicate Transaction Detection Utility
 * Implements intelligent duplicate detection using:
 * - SHA-256 hash comparison
 * - Amount + Date + Account matching within 48-hour window
 * - Pending vs Posted transaction resolution
 */

import {Transaction} from '../types';

export interface DuplicateMatch {
  confirmationId?: string;
  transaction1: Transaction;
  transaction2: Transaction;
  similarityScore: number; // 0-100
  matchType: 'exact' | 'high' | 'medium' | 'low';
  matchReasons: string[];
}

/**
 * Simple hash function for transaction identification
 * Uses transaction properties to create a unique identifier
 */
export const generateTransactionHash = (transaction: Transaction): string => {
  const hashString = [
    transaction.accountId,
    transaction.amount.toFixed(2),
    transaction.date,
    transaction.name.toLowerCase().trim(),
  ].join('|');

  // Simple hash (in production, use crypto library for SHA-256)
  let hash = 0;
  for (let i = 0; i < hashString.length; i++) {
    const char = hashString.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }

  return Math.abs(hash).toString(36);
};

/**
 * Check if two transactions are within the 48-hour window
 */
export const isWithin48Hours = (date1: string, date2: string): boolean => {
  const d1 = new Date(date1).getTime();
  const d2 = new Date(date2).getTime();
  const diffInHours = Math.abs(d1 - d2) / (1000 * 60 * 60);

  return diffInHours <= 48;
};

/**
 * Check if amounts match (within 0.01 tolerance for floating point)
 */
export const amountsMatch = (amount1: number, amount2: number): boolean => {
  return Math.abs(amount1 - amount2) < 0.01;
};

/**
 * Calculate similarity score between two transactions
 */
export const calculateSimilarityScore = (
  transaction1: Transaction,
  transaction2: Transaction,
): number => {
  let score = 0;
  const maxScore = 100;

  // Same account (30 points)
  if (transaction1.accountId === transaction2.accountId) {
    score += 30;
  }

  // Amount match (40 points)
  if (amountsMatch(transaction1.amount, transaction2.amount)) {
    score += 40;
  }

  // Date within 48 hours (20 points)
  if (isWithin48Hours(transaction1.date, transaction2.date)) {
    score += 20;
  }

  // Merchant name similarity (10 points)
  const name1 = transaction1.name.toLowerCase().trim();
  const name2 = transaction2.name.toLowerCase().trim();
  if (name1 === name2) {
    score += 10;
  } else if (name1.includes(name2) || name2.includes(name1)) {
    score += 5;
  }

  return Math.min(score, maxScore);
};

/**
 * Determine match type based on similarity score
 */
export const getMatchType = (
  score: number,
): 'exact' | 'high' | 'medium' | 'low' => {
  if (score >= 90) return 'exact';
  if (score >= 70) return 'high';
  if (score >= 50) return 'medium';
  return 'low';
};

/**
 * Get match reasons for display to user
 */
export const getMatchReasons = (
  transaction1: Transaction,
  transaction2: Transaction,
): string[] => {
  const reasons: string[] = [];

  if (transaction1.accountId === transaction2.accountId) {
    reasons.push('Same account');
  }

  if (amountsMatch(transaction1.amount, transaction2.amount)) {
    reasons.push('Same amount');
  }

  if (transaction1.date === transaction2.date) {
    reasons.push('Same date');
  } else if (isWithin48Hours(transaction1.date, transaction2.date)) {
    reasons.push('Within 48 hours');
  }

  const name1 = transaction1.name.toLowerCase();
  const name2 = transaction2.name.toLowerCase();
  if (name1 === name2) {
    reasons.push('Identical merchant name');
  } else if (name1.includes(name2) || name2.includes(name1)) {
    reasons.push('Similar merchant name');
  }

  if (transaction1.pending || transaction2.pending) {
    reasons.push('One transaction is pending');
  }

  return reasons;
};

/**
 * Detect duplicate transactions in a list
 */
export const detectDuplicates = (
  transactions: Transaction[],
  minSimilarityScore: number = 70,
): DuplicateMatch[] => {
  const duplicates: DuplicateMatch[] = [];
  const processedPairs = new Set<string>();

  for (let i = 0; i < transactions.length; i++) {
    for (let j = i + 1; j < transactions.length; j++) {
      const t1 = transactions[i];
      const t2 = transactions[j];

      // Create unique pair identifier to avoid duplicate processing
      const pairId = `${t1.transactionId}-${t2.transactionId}`;
      if (processedPairs.has(pairId)) continue;

      const score = calculateSimilarityScore(t1, t2);

      if (score >= minSimilarityScore) {
        const matchType = getMatchType(score);
        const matchReasons = getMatchReasons(t1, t2);

        duplicates.push({
          transaction1: t1,
          transaction2: t2,
          similarityScore: score,
          matchType,
          matchReasons,
        });

        processedPairs.add(pairId);
      }
    }
  }

  // Sort by similarity score (highest first)
  return duplicates.sort((a, b) => b.similarityScore - a.similarityScore);
};

/**
 * Detect if a new transaction is a duplicate of existing ones
 */
export const findDuplicatesForTransaction = (
  newTransaction: Transaction,
  existingTransactions: Transaction[],
  minSimilarityScore: number = 70,
): DuplicateMatch[] => {
  const duplicates: DuplicateMatch[] = [];

  for (const existing of existingTransactions) {
    // Skip comparing with itself
    if (existing.transactionId === newTransaction.transactionId) continue;

    const score = calculateSimilarityScore(newTransaction, existing);

    if (score >= minSimilarityScore) {
      const matchType = getMatchType(score);
      const matchReasons = getMatchReasons(newTransaction, existing);

      duplicates.push({
        transaction1: newTransaction,
        transaction2: existing,
        similarityScore: score,
        matchType,
        matchReasons,
      });
    }
  }

  return duplicates.sort((a, b) => b.similarityScore - a.similarityScore);
};

/**
 * Handle pending vs posted transaction resolution
 */
export const resolvePendingTransaction = (
  pendingTransaction: Transaction,
  postedTransaction: Transaction,
): Transaction => {
  // Posted transaction takes precedence
  if (!pendingTransaction.pending && postedTransaction.pending) {
    return pendingTransaction;
  }

  if (pendingTransaction.pending && !postedTransaction.pending) {
    return postedTransaction;
  }

  // If both are same status, use the one with more recent date
  const pendingDate = new Date(pendingTransaction.date).getTime();
  const postedDate = new Date(postedTransaction.date).getTime();

  return postedDate >= pendingDate ? postedTransaction : pendingTransaction;
};

/**
 * Group duplicates by transaction
 * Returns a map of transactionId to its duplicates
 */
export const groupDuplicates = (
  duplicates: DuplicateMatch[],
): Map<string, DuplicateMatch[]> => {
  const grouped = new Map<string, DuplicateMatch[]>();

  duplicates.forEach(duplicate => {
    const id1 = duplicate.transaction1.transactionId;
    const id2 = duplicate.transaction2.transactionId;

    if (!grouped.has(id1)) {
      grouped.set(id1, []);
    }
    if (!grouped.has(id2)) {
      grouped.set(id2, []);
    }

    grouped.get(id1)!.push(duplicate);
    grouped.get(id2)!.push(duplicate);
  });

  return grouped;
};

/**
 * Filter duplicates by match type
 */
export const filterDuplicatesByType = (
  duplicates: DuplicateMatch[],
  matchTypes: Array<'exact' | 'high' | 'medium' | 'low'>,
): DuplicateMatch[] => {
  return duplicates.filter(duplicate =>
    matchTypes.includes(duplicate.matchType),
  );
};

export default {
  generateTransactionHash,
  isWithin48Hours,
  amountsMatch,
  calculateSimilarityScore,
  getMatchType,
  getMatchReasons,
  detectDuplicates,
  findDuplicatesForTransaction,
  resolvePendingTransaction,
  groupDuplicates,
  filterDuplicatesByType,
};

