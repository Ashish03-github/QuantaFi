import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import {ExpenseCategoriesResponse} from '../types';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetExpensesCategories = ({
  month,
  year,
}:{month?:number, year?:number}) => {
  // console.log("MONTH AND YEAR =>", month, year)
  const [expenseCategories, setExpenseCategories] = React.useState<string[]>(
    [],
  );
  const {loading: getExpenseCategoriesLoading, makeApiCall} = useApi({
    url:  (month && year) ? `/auth/expense/getCategory?month=${month}&year=${year}` : '/auth/expense/getCategory',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getExpneseCategories = async () => {
    const {response, error} = await makeApiCall<
      undefined,
      ExpenseCategoriesResponse
    >();

    // console.log("Expense categories response =>",response);


    if (response?.success) {
      setExpenseCategories(response.categories);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setExpenseCategories([]);
    }
    if (error) {
      showToast('error', error.message);
      setExpenseCategories([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getExpneseCategories();
    }, [month, year]),
  );

  return {getExpenseCategoriesLoading, expenseCategories, getExpneseCategories};
};

export default useGetExpensesCategories;
