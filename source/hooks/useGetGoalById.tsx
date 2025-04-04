
import React, {useCallback} from 'react';
import useApi from './useApi';
import useToast from './useToast';
import {useFocusEffect} from '@react-navigation/native';

export const initialGoalState:IGoalById  ={
  _id: "",
  userId: "",
  name: "",
  targetAmount: "",
  currentAmount: "",
  targetDate: "",
  category: "",
  status: "",
  paymentFrequency: "",
  milestones: [],
  createdAt: "",
  updatedAt: "",
  __v: "",
  percentage: "",
  targetMonth: "",
  targetYear: "",
}

export interface IGoalById {
    _id: string;
    userId: string;
    name: string;
    targetAmount: string;
    currentAmount: string;
    targetDate?: string;
    category: string;
    status: "in-progress" | "completed" | "cancelled" | ''; 
    paymentFrequency: "Daily" | "Weekly" | "Bi-Weekly" | "Monthly" | "Yearly" | '';
    milestones?: any[];
    createdAt?: string;
    updatedAt?: string;
    __v?: string;
    percentage: string;
    targetMonth: string;
    targetYear: string;
}


interface IGoalByIdRes {
    success: boolean;
    message: string;
    goal:IGoalById
}

const useGetGoalById = (id?:string) => {
  const [goal, setGoal] = React.useState<IGoalById>(initialGoalState);
  const {loading:isGoalLoading , makeApiCall} = useApi({
    url: `/auth/savings-goals/${id}`,
    method: 'GET',
  });
  const {showToast} = useToast();
  const getGoalById = async () => {
    const {response, error} = await makeApiCall<IGoalById, IGoalByIdRes>();

    if (response?.success) {
        setGoal(response?.goal);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setGoal(initialGoalState);
    }
    if (error) {
      showToast('error', error?.message);
      setGoal(initialGoalState);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getGoalById();
    }, [id]),
  );

  return {goal,getGoalById,isGoalLoading};
};


// 

export default useGetGoalById;
