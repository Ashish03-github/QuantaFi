import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {HExpense, IFilteredExpensesResponse } from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

type FormattedExpenseRow = string[];

const useGetExpenseHistory = (
  category = 'groceries',
  startDate = '2024-04-07',
  endDate = '2025-05-07',
) => {
  const [expensesHistory, setExpensesHistory] = React.useState<HExpense[]>([]);
  const [summaryTableDataFormatted, setSummaryTableDataFormatted] =
  React.useState<FormattedExpenseRow[]>([]);
  const {loading: getExpensesHistoryLoading, makeApiCall} = useApi({
    url: `/auth/filtered-expenses?category=${category}&startDate=${startDate}&endDate=${endDate}`,
    method: 'GET',
  });
  const {showToast} = useToast();

  const getExpensesHistory = async () => {
    const {response, error} = await makeApiCall<undefined, IFilteredExpensesResponse>();

    if (response?.success) {
      setExpensesHistory(response.expenses);
      const summaryTableDataFormattedTemp: FormattedExpenseRow[] = [];
      response.expenses
        .filter(dat => dat.amount !== 0)
        .forEach(d => {
          summaryTableDataFormattedTemp.push([d.monthYear, d.category, '$' + d.amount]);
        });
      setSummaryTableDataFormatted(summaryTableDataFormattedTemp);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setExpensesHistory([]);
    }
    if (error) {
      showToast('error', error.message);
      setExpensesHistory([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
        getExpensesHistory();
    }, [category, startDate, endDate]),
  );

  return {getExpensesHistoryLoading, getExpensesHistory, expensesHistory, summaryTableDataFormatted };
};

export default useGetExpenseHistory;
