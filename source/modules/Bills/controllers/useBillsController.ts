import React from 'react';
import { IfilterState, BillFormData, IBills } from '../types';
import {
  useGetAllBills,
  useGetUpcomingBills,
  useGetPastBills,
  useSaveBills,
  useUpdatePaymentStatusNew,
} from '../hooks';

// Re-export IfilterState as IBillsControllerFilterState for backward compatibility
export type IBillsControllerFilterState = IfilterState;

interface UseBillsControllerProps {
  filterState: IfilterState;
  selectedTab: 'Upcoming Bills' | 'Past Bills';
}

export const useBillsController = ({
  filterState,
  selectedTab,
}: UseBillsControllerProps) => {
  // Hooks
  const { allBills, getAllBills, isAllBillsLoading } = useGetAllBills();
  
  const { upcomingBills, getUpcomingBills, isUpcomingBillsLoading } = useGetUpcomingBills(filterState);
  
  const { pastBills, getPastBills, isPastBillsLoading } = useGetPastBills(filterState);
  
  const { saveBill, loading: isSavingBill } = useSaveBills();
  
  const { updatePaymentStatus, updatePaymentStatusLoading } = useUpdatePaymentStatusNew();

  // Computed values
  const currentBills = React.useMemo(() => {
    return selectedTab === 'Upcoming Bills' ? upcomingBills : pastBills;
  }, [selectedTab, upcomingBills, pastBills]);

  const isLoading = React.useMemo(() => {
    return selectedTab === 'Upcoming Bills' ? isUpcomingBillsLoading : isPastBillsLoading;
  }, [selectedTab, isUpcomingBillsLoading, isPastBillsLoading]);

  // Actions
  const handleSaveBill = React.useCallback(async (billData: BillFormData) => {
    try {
      const billDetails = {
        ...billData,
        notes: billData.notes || '',
        status: billData.status || 'pending',
        daysBefore: '1',
        type: 'bill',
      };
      await saveBill(billDetails);
      // Refresh bills after saving
      if (selectedTab === 'Upcoming Bills') {
        getUpcomingBills();
      } else {
        getPastBills();
      }
    } catch (error) {
      console.error('Error saving bill:', error);
    }
  }, [saveBill, selectedTab, filterState, getUpcomingBills, getPastBills]);

  const handleUpdatePaymentStatus = React.useCallback(async (bill: IBills) => {
    try {
      await updatePaymentStatus(bill);
      // Refresh bills after updating status
      if (selectedTab === 'Upcoming Bills') {
        getUpcomingBills();
      } else {
        getPastBills();
      }
    } catch (error) {
      console.error('Error updating payment status:', error);
    }
  }, [updatePaymentStatus, selectedTab, getUpcomingBills, getPastBills]);

  const refreshBills = React.useCallback(() => {
    if (selectedTab === 'Upcoming Bills') {
      getUpcomingBills();
    } else {
      getPastBills();
    }
  }, [selectedTab, getUpcomingBills, getPastBills]);

  return {
    // Data
    allBills,
    upcomingBills,
    pastBills,
    currentBills,

    // Loading states
    isAllBillsLoading,
    isUpcomingBillsLoading,
    isPastBillsLoading,
    isLoading,
    isSavingBill,
    updatePaymentStatusLoading,

    // Actions
    getAllBills,
    getUpcomingBills,
    getPastBills,
    handleSaveBill,
    handleUpdatePaymentStatus,
    refreshBills,
  };
};
