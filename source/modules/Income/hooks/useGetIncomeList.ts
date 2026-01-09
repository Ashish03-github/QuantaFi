/**
 * Hook for fetching income list
 */

import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import useToast from '../../../hooks/useToast';
import { incomeApi } from '../../../services/api';
import { Income } from '../../../services/api/types';

interface UseGetIncomeListParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
  category?: string;
  isConfirmed?: boolean;
  autoFetch?: boolean;
}

const useGetIncomeList = (params: UseGetIncomeListParams = {}) => {
  const { autoFetch = true, ...queryParams } = params;
  const [incomeList, setIncomeList] = useState<Income[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const { showToast } = useToast();

  const fetchIncomeList = useCallback(async (overrideParams?: typeof queryParams) => {
    setLoading(true);
    try {
      const result = await incomeApi.getIncomeList(overrideParams || queryParams);

      if (result.success && result.data) {
        const response = result.data;
        if (response.success && response.data) {
          setIncomeList(response.data);
          setTotalCount(response.totalCount || response.data.length);
        } else if (response.message) {
          showToast('error', response.message);
          setIncomeList([]);
        }
      } else if (result.error) {
        showToast('error', result.error);
        setIncomeList([]);
      }
    } finally {
      setLoading(false);
    }
  }, [queryParams, showToast]);

  useFocusEffect(
    useCallback(() => {
      if (autoFetch) {
        fetchIncomeList();
      }
    }, [autoFetch, fetchIncomeList]),
  );

  return {
    incomeList,
    loading,
    totalCount,
    refetch: fetchIncomeList,
  };
};

export default useGetIncomeList;
