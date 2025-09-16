import useApi from '../../../hooks/useApi';
import useToast from '../../../hooks/useToast';
import analyticsService from '../../../utils/analytics';

interface IGoalProgress {
  amount: number;
}

interface IGoalProgressRes {
  success: boolean;
  message: string;
  goal: IGoalProgress;
}

const useGoalProgress = (id?: string) => {
  const {loading: updateGoalProgressLoading, makeApiCall} = useApi({
    url: `/auth/savings-goals/${id}/progress`,
    method: 'PUT',
  });
  const {showToast} = useToast();

  const updateGoalProgress = async (formData: IGoalProgress) => {
    const {response, error} = await makeApiCall<
      IGoalProgress,
      IGoalProgressRes
    >(formData);

    // console.log("update goal progress ==>",response)

    if (response?.success) {
      showToast('success', response.message);
      analyticsService.logGoalProgress(id || '', formData.amount);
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

  return {updateGoalProgressLoading, updateGoalProgress};
};

export default useGoalProgress;
