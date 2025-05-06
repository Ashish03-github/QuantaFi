
import React, {useCallback} from 'react';
import useApi from './useApi';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';
import { Debt, DebtsResponse } from './index.type';

export const initialGoalState:Debt = {
  _id: "",
  name: "",
  initialAmount: 0,
  interestRate: 0,
  minimumPayment: 0,
  status: "",
  dueDate: "", // ISO string format
  createdAt: "", // ISO string format
  updatedAt: "", // ISO string format
  user: "",
  __v: 0,
}

const useGetDebtDetailsById = (id?:string) => {
  const [debt, setDebt] = React.useState<Debt>(initialGoalState);
  const {loading:isDebtLoading , makeApiCall} = useApi({
    url: `/auth/debts/${id}`,
    method: 'GET',
  });
  const {showToast} = useToast();
  const getDebtById = async () => {
    const {response, error} = await makeApiCall<Debt, DebtsResponse>();

    if (response?.success) {
        setDebt(response?.debt);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setDebt(initialGoalState);
    }
    if (error) {
      showToast('error', error?.message);
      setDebt(initialGoalState);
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
