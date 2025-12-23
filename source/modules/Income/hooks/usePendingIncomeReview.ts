/**
 * Hook for managing pending income review
 */

import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import useToast from '../../../hooks/useToast';
import { incomeApi } from '../../../services/api';

interface PendingIncomeItem {
  _id: string;
  transactionId: string;
  source: string;
  amount: number;
  date: string;
  suggestedCategory: string;
  confidence: number;
}

const usePendingIncomeReview = (autoFetch = true) => {
  const [pendingItems, setPendingItems] = useState<PendingIncomeItem[]>([]);
  const [totalPending, setTotalPending] = useState(0);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const { showToast } = useToast();

  const fetchPendingReview = useCallback(async () => {
    setLoading(true);
    try {
      const result = await incomeApi.getPendingIncomeReview();

      if (result.success && result.data?.success && result.data.data) {
        setPendingItems(result.data.data.pendingItems);
        setTotalPending(result.data.data.totalPending);
      } else {
        showToast('error', result.error || 'Failed to fetch pending income');
        setPendingItems([]);
        setTotalPending(0);
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const confirmIncome = useCallback(async (
    incomeId: string,
    data?: { category?: string; source?: string },
  ): Promise<boolean> => {
    setActionLoading(true);
    try {
      const result = await incomeApi.confirmIncome(incomeId, data);

      if (result.success && result.data?.success) {
        showToast('success', 'Income confirmed');
        // Remove from pending list
        setPendingItems(prev => prev.filter(item => item._id !== incomeId));
        setTotalPending(prev => Math.max(0, prev - 1));
        return true;
      } else {
        showToast('error', result.error || 'Failed to confirm income');
        return false;
      }
    } finally {
      setActionLoading(false);
    }
  }, [showToast]);

  const rejectIncome = useCallback(async (
    incomeId: string,
    reason?: string,
  ): Promise<boolean> => {
    setActionLoading(true);
    try {
      const result = await incomeApi.rejectIncome(incomeId, { reason });

      if (result.success && result.data?.success) {
        showToast('success', 'Income rejected');
        // Remove from pending list
        setPendingItems(prev => prev.filter(item => item._id !== incomeId));
        setTotalPending(prev => Math.max(0, prev - 1));
        return true;
      } else {
        showToast('error', result.error || 'Failed to reject income');
        return false;
      }
    } finally {
      setActionLoading(false);
    }
  }, [showToast]);

  const detectIncome = useCallback(async (params?: {
    startDate?: string;
    endDate?: string;
    accountIds?: string[];
  }) => {
    setActionLoading(true);
    try {
      const result = await incomeApi.detectIncome(params);

      if (result.success && result.data?.success) {
        showToast('success', `Detected ${result.data.data?.detected.length || 0} income transactions`);
        // Refresh pending list
        await fetchPendingReview();
        return result.data.data?.detected || [];
      } else {
        showToast('error', result.error || 'Failed to detect income');
        return [];
      }
    } finally {
      setActionLoading(false);
    }
  }, [showToast, fetchPendingReview]);

  useFocusEffect(
    useCallback(() => {
      if (autoFetch) {
        fetchPendingReview();
      }
    }, [autoFetch, fetchPendingReview]),
  );

  return {
    pendingItems,
    totalPending,
    loading,
    actionLoading,
    refetch: fetchPendingReview,
    confirmIncome,
    rejectIncome,
    detectIncome,
  };
};

export default usePendingIncomeReview;
