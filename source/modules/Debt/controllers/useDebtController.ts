import React from 'react';
import { Debt, DebtPayload } from '../types';
import {
  useGetActiveDebt,
  useGetDebtChartData,
  useGetDebtComparision,
  useGetPaymentSchedule,
  useGetDebtStatus,
  useSaveDebt,
  useUpdateDebtPaymentStatus,
} from '../hooks';

interface UseDebtControllerProps {
  selectedTab: 'snowballMethod' | 'avalancheMethod';
  selectedDebt?: Debt | null;
}

export const useDebtController = ({
  selectedTab,
  selectedDebt,
}: UseDebtControllerProps) => {
  // Hooks
  const { activeDebt, getActiveDebts, isActiveDebtLoading } = useGetActiveDebt();
  
  const { debtChartData, getDebtChartData, isDebtChartDataLoading } = useGetDebtChartData();
  
  const { comparisonData: debtComparison, getDebtComparision, isDebtComparisionLoading } = useGetDebtComparision();
  
  const { schedules: paymentSchedule, getPaymentSchedule, isPaymentScheduleLoading } = useGetPaymentSchedule();
  
  const { debtStatus, getDebtStatus, isDebtStatusLoading } = useGetDebtStatus();
  
  const { saveDebt, loading: isSavingDebt } = useSaveDebt();
  
  const { updateDebtPaymentStatus, updatePaymentStatusLoading } = useUpdateDebtPaymentStatus(selectedDebt?._id);

  // Computed values
  const isLoading = React.useMemo(() => {
    return (
      isActiveDebtLoading ||
      isDebtChartDataLoading ||
      isDebtComparisionLoading ||
      isPaymentScheduleLoading ||
      isDebtStatusLoading
    );
  }, [
    isActiveDebtLoading,
    isDebtChartDataLoading,
    isDebtComparisionLoading,
    isPaymentScheduleLoading,
    isDebtStatusLoading,
  ]);

  // Actions
  const handleSaveDebt = React.useCallback(async (debtData: DebtPayload) => {
    try {
      await saveDebt(debtData);
      // Refresh all debt data after saving
      await refreshAllDebtData();
    } catch (error) {
      console.error('Error saving debt:', error);
    }
  }, [saveDebt]);

  const handleUpdateDebtPaymentStatus = React.useCallback(async (debt: Debt) => {
    try {
      await updateDebtPaymentStatus({
        ...debt,
        status: 'Paid',
        type: 'email',
      });
      // Refresh all debt data after updating
      await refreshAllDebtData();
    } catch (error) {
      console.error('Error updating debt payment status:', error);
    }
  }, [updateDebtPaymentStatus]);

  const refreshAllDebtData = React.useCallback(async () => {
    try {
      await Promise.all([
        getActiveDebts(),
        getDebtChartData(),
        getDebtComparision(),
        getPaymentSchedule(),
        getDebtStatus(),
      ]);
    } catch (error) {
      console.error('Error refreshing debt data:', error);
    }
  }, [
    getActiveDebts,
    getDebtChartData,
    getDebtComparision,
    getPaymentSchedule,
    getDebtStatus,
  ]);

  return {
    // Data
    activeDebt,
    debtChartData,
    debtComparison,
    paymentSchedule,
    debtStatus,

    // Loading states
    isActiveDebtLoading,
    isDebtChartDataLoading,
    isDebtComparisionLoading,
    isPaymentScheduleLoading,
    isDebtStatusLoading,
    isLoading,
    updatePaymentStatusLoading,
    isSavingDebt,

    // Actions
    getActiveDebts,
    getDebtChartData,
    getDebtComparision,
    getPaymentSchedule,
    getDebtStatus,
    handleSaveDebt,
    handleUpdateDebtPaymentStatus,
    refreshAllDebtData,
  };
};
