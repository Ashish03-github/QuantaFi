import {View, Text} from 'react-native';
import React from 'react';
import useApi from './useApi';
import {ISaveExpensesReq, ISaveBudgetRes} from './index.type';
import useToast from './useToast';

const useSaveExpense = ({id}: {id?: string}) => {
  const {loading: getOrSaveExpenseLoading, makeApiCall} = useApi({
    url: id ? `/auth/expense/${id}` : '/auth/expense',
    method: id ? 'PATCH' : 'POST',
  });
  const {showToast} = useToast();

  const saveExpense = async (formData: ISaveExpensesReq) => {
    const {response, error} = await makeApiCall<
      ISaveExpensesReq,
      ISaveBudgetRes
    >(formData);

    // console.log(response, formData, id);

    if (response?.success) {
      showToast('success', response.message);

      return response;
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);
      return response;
    }
    if (error) {
      showToast('error', error.message);
    }
  };
  return {getOrSaveExpenseLoading, saveExpense};
};

export default useSaveExpense;
