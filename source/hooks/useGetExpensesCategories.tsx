import {View, Text} from 'react-native';
import React, {useCallback} from 'react';
import useApi from './useApi';
import {ExpenseCategoriesResponse, ICategoriesRes} from './index.type';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

const useGetExpensesCategories = () => {
  const [expenseCategories, setExpenseCategories] = React.useState<string[]>([]);
  const {loading: getExpenseCategoriesLoading, makeApiCall} = useApi({
    url: '/auth/expense/getCategory',
    method: 'GET',
  });
  const {showToast} = useToast();

  const getExpneseCategories = async () => {
    const {response, error} = await makeApiCall<undefined, ExpenseCategoriesResponse>();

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
    }, []),
  );

  return {getExpenseCategoriesLoading, expenseCategories, getExpneseCategories};
};

export default useGetExpensesCategories