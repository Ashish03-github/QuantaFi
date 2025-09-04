import useApi from './useApi';
import { IActiveGoalsRes, ISaveGoalsRes, IActiveGoals } from './index.type';
import useToast from './useToast';
import analyticsService from '../utils/analytics';

const useSaveGoals = (id?: string) => {
  const { loading: isSavingOrEditingInProgress, makeApiCall } = useApi({
    url: id ? `/auth/savings-goals/${id}` : '/auth/savings-goals',
    method: id ? 'PUT' : 'POST',
  });

  const { showToast } = useToast();

  const saveGoals = async (data: IActiveGoals) => {
    const { response, error } = await makeApiCall<
      IActiveGoals['values'],
      ISaveGoalsRes
    >(data.values);
    
    if (response?.success) {
      showToast('success', response.message);
      
      // Track analytics for goal operations
      if (response.goal) {
        const goalName = response.goal.name || 
          `${response.goal.category || 'Savings'} Goal - $${response.goal.targetAmount || '0'}`;
        
        if (id) {
          // Editing existing goal
          await analyticsService.logGoalEdited(
            response.goal._id,
            goalName,
            response.goal.targetAmount,
            response.goal.category || 'not available',
            response.goal.targetDate,
          );
        } else {
          // Creating new goal
          await analyticsService.logGoalCreated(
            response.goal._id,
            goalName,
            response.goal.targetAmount,
            response.goal.category || 'not available',
            response.goal.targetDate,
          );
        }
      }
    }

    if (!response?.success && response?.message) {
      // console.log("Error Toast:", response.message);
      showToast('error', response.message);
    }

    if (error) {
      // console.log("Error Toast:", error.message);
      showToast('error', error.message);
    }

    return response;
  };

  return { isSavingOrEditingInProgress, saveGoals };
};

export default useSaveGoals;
