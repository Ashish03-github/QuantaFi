/**
 * Hook for managing income (create, update, delete)
 */

import { useState, useCallback } from 'react';
import useToast from '../../../hooks/useToast';
import { incomeApi } from '../../../services/api';
import { Income, CreateIncomeRequest, UpdateIncomeRequest } from '../../../services/api/types';

const useManageIncome = () => {
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const createIncome = useCallback(async (data: CreateIncomeRequest): Promise<Income | null> => {
    setLoading(true);
    try {
      const result = await incomeApi.createIncome(data);

      if (result.success && result.data?.success && result.data.data) {
        showToast('success', result.data.message || 'Income created successfully');
        return result.data.data;
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to create income');
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const updateIncome = useCallback(async (
    incomeId: string,
    data: UpdateIncomeRequest,
  ): Promise<Income | null> => {
    setLoading(true);
    try {
      const result = await incomeApi.updateIncome(incomeId, data);

      if (result.success && result.data?.success && result.data.data) {
        showToast('success', result.data.message || 'Income updated successfully');
        return result.data.data;
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to update income');
        return null;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const deleteIncome = useCallback(async (incomeId: string): Promise<boolean> => {
    setLoading(true);
    try {
      const result = await incomeApi.deleteIncome(incomeId);

      if (result.success && result.data?.success) {
        showToast('success', result.data.message || 'Income deleted successfully');
        return true;
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to delete income');
        return false;
      }
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  return {
    loading,
    createIncome,
    updateIncome,
    deleteIncome,
  };
};

export default useManageIncome;
