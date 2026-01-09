/**
 * Hook for fetching monthly income summary with trends
 */

import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import useToast from '../../../hooks/useToast';
import { incomeApi } from '../../../services/api';
import { MonthlyIncomeResponse } from '../../../services/api/types';

interface MonthlyIncomeData {
  month: string;
  year: number;
  totalIncome: number;
  breakdown: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
  trends: Array<{
    month: string;
    amount: number;
  }>;
}

const useGetMonthlyIncome = (month: number, year: number, autoFetch = true) => {
  const [data, setData] = useState<MonthlyIncomeData | null>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const fetchMonthlyIncome = useCallback(async (overrideMonth?: number, overrideYear?: number) => {
    setLoading(true);
    try {
      const result = await incomeApi.getMonthlyIncome({
        month: overrideMonth || month,
        year: overrideYear || year,
      });

      if (result.success && result.data?.success && result.data.data) {
        setData(result.data.data);
      } else {
        showToast('error', result.error || result.data?.message || 'Failed to fetch monthly income');
        setData(null);
      }
    } finally {
      setLoading(false);
    }
  }, [month, year, showToast]);

  useFocusEffect(
    useCallback(() => {
      if (autoFetch) {
        fetchMonthlyIncome();
      }
    }, [autoFetch, fetchMonthlyIncome]),
  );

  return {
    data,
    loading,
    refetch: fetchMonthlyIncome,
  };
};

export default useGetMonthlyIncome;
