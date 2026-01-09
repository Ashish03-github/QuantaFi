import React, { useCallback } from 'react';
import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import { useFocusEffect } from '@react-navigation/native';
import { IActiveGoals, IActiveGoalsRes, IGoalById } from '../types';


const useGetActiveGoals = (id?: string) => {
  const [activeGoals, setActiveGoals] = React.useState<IActiveGoals[]>([]);
  const { loading: isActiveGoalsLoading, makeApiCall } = useApi({
    url: id ? `/auth/savings-goals/${id}` : '/auth/savings-goals/active',
    method: 'GET',
  });
  const { showToast } = useToast();

  const getActiveGoals = async () => {
    const { response, error } = await makeApiCall<IGoalById, IActiveGoalsRes>();
    // console.log("RESPONSE =>", response)
    if (response?.success) {
      // Transform the API response to match the expected structure
      const transformedGoals: IActiveGoals[] = response.goals.map((goal: IGoalById) => ({
        values: {
          _id: goal._id,
          name: goal.name,
          targetAmount: goal.targetAmount,
          currentAmount: goal.currentAmount,
          percentage: goal.percentage,
          category: goal.category,
          targetMonth: goal.targetMonth,
          targetYear: goal.targetYear,
        },
        errors: {
          _id: '',
          name: '',
          targetAmount: '',
          currentAmount: '',
          percentage: '',
          category: '',
          targetMonth: '',
          targetYear: '',
        },
      }));
      setActiveGoals(transformedGoals);
    }

    if (!response?.success && response?.message) {
      showToast('error', response.message);

      setActiveGoals([]);
    }
    if (error) {
      showToast('error', error?.message);
      setActiveGoals([]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getActiveGoals();
    }, []),
  );

  return { activeGoals, getActiveGoals, isActiveGoalsLoading };
};


//

export default useGetActiveGoals;
