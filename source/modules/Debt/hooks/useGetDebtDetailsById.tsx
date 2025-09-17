
import React, {useCallback} from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import {useFocusEffect} from '@react-navigation/native';
import { Debt, DebtsByIdResponse, DebtsResponse } from '../types';

export const initialDebtState: Debt = {
  __v: 0,
  _id: '',
  name: '',
  initialAmount: 0,
  interestRate: 0,
  minimumPayment: 0,
  status: '',
  dueDate: '',
  createdAt: '',
  updatedAt: '',
  user: '',
  timeOfDay: '',
  daysBefore: '',
  type: '',
};

const useGetDebtDetailsById = (id?:string) => {
  const [debt, setDebt] = React.useState<Debt>(initialDebtState);
  const {loading:isDebtLoading , makeApiCall} = useApi({
    url: `/auth/debts/${id}`,
    method: 'GET',
  });

  const getDebtById = async () => {
    const {response, error} = await makeApiCall<undefined, DebtsByIdResponse>();

    if (response?.success) {
        setDebt(response?.debt);
    }

    if (!response?.success && response?.message) {
      setDebt(initialDebtState);
    }
    if (error) {
      setDebt(initialDebtState);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getDebtById();
    }, [id]),
  );

  return { debt, getDebtById, isDebtLoading};
};
export default useGetDebtDetailsById;
