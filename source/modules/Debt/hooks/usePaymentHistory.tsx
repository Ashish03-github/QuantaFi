import {useState, useMemo, useCallback} from 'react';
import {
  transformPaymentHistoryData,
  TimeRange,
  TransformedPaymentData,
} from '../utils/paymentHistoryTransformer';
import {PaymentSchedule} from '../types';

export interface PaymentDetails {
  principal: number;
  interest: number;
  total: number;
  month: string;
}

const generateDummyPaymentSchedule = (): PaymentSchedule[] => {
  const dummyData: PaymentSchedule[] = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const date = new Date(now);
    date.setMonth(now.getMonth() - i);
    const monthStr = date.toISOString().split('T')[0];

    const monthIndex = 11 - i;
    const totalPayment = 400 * Math.pow(0.96, monthIndex);
    const principalRatio = 0.75 + monthIndex * 0.015;
    const basePrincipal = totalPayment * principalRatio;
    const baseInterest = totalPayment - basePrincipal;
    const remainingBalance = Math.max(0, 10000 - monthIndex * 600);

    dummyData.push({
      debtName: 'Credit Card',
      month: monthStr,
      paymentAmount: totalPayment,
      principal: `$${Math.max(0, basePrincipal).toFixed(2)}`,
      interest: `$${Math.max(0, baseInterest).toFixed(2)}`,
      remainingBalance: remainingBalance,
    });
  }
  return dummyData;
};

export const usePaymentHistory = (initialTimeRange: TimeRange = '12months') => {
  const [timeRange, setTimeRange] = useState<TimeRange>(initialTimeRange);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const schedulesToUse = useMemo(() => {
    return generateDummyPaymentSchedule();
  }, []);

  const transformedData: TransformedPaymentData = useMemo(() => {
    if (!schedulesToUse || schedulesToUse.length === 0) {
      return {
        combinedData: {
          lineData: {
            dataSets: [],
          },
        },
        labels: [],
        monthlyData: [],
      };
    }

    return transformPaymentHistoryData(schedulesToUse, timeRange);
  }, [schedulesToUse, timeRange]);

  const paymentDetails: PaymentDetails | null = useMemo(() => {
    if (
      selectedIndex === null ||
      !transformedData.monthlyData ||
      selectedIndex >= transformedData.monthlyData.length
    ) {
      if (
        transformedData.monthlyData &&
        transformedData.monthlyData.length > 0
      ) {
        const latest =
          transformedData.monthlyData[transformedData.monthlyData.length - 1];
        return {
          principal: latest.principal,
          interest: latest.interest,
          total: latest.total,
          month: latest.month,
        };
      }
      return null;
    }

    const selected = transformedData.monthlyData[selectedIndex];
    return {
      principal: selected.principal,
      interest: selected.interest,
      total: selected.total,
      month: selected.month,
    };
  }, [selectedIndex, transformedData.monthlyData]);

  const handleTimeRangeChange = useCallback((newTimeRange: TimeRange) => {
    setSelectedIndex(null);
    setTimeRange(newTimeRange);
  }, []);

  const handleDataPointSelect = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  return {
    transformedData,
    paymentDetails,
    labels: transformedData.labels,
    monthlyData: transformedData.monthlyData,

    timeRange,
    selectedIndex,
    isLoading: false,

    setTimeRange: handleTimeRangeChange,
    selectDataPoint: handleDataPointSelect,
    refreshData: () => {},
  };
};
