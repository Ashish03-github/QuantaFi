import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {IGetExpensesRes} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetExpenses = ({
  type,
  month,
  year,
}: {
  type: string;
  month: string;
  year: number;
}) => {
  const [expenses, setExpenses] = React.useState<IGetExpensesRes>();
  const {loading: getExpensesLoading, makeApiCall} = useApi({
    url: `/auth/expense/user?type=${type}&month=${month}&year=${year}`,
    method: 'GET',
  });
  const {showToast} = useToast();

  const getExpenses = async () => {
    const {response, error} = await makeApiCall<undefined, IGetExpensesRes>();

    if (response?.success) {
      setExpenses(response);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setExpenses(undefined);
    }
    if (error) {
      showToast('error', error.message);
      setExpenses(undefined);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getExpenses();
    }, [type, month, year]),
  );

  return {getExpensesLoading, getExpenses, expenses};
};

export default useGetExpenses;
