import { useState, useCallback } from 'react';
import { validateSaveGoalsDetails } from '../../../utils/validations';
import useSaveGoals from '../../../hooks/useSaveGoals';
import useDeleteGoal from '../../../hooks/useDeleteGoal';
// import { initialGoalState } from '../../../zustang/store/goalStore';
import useGoalsStore from '../../../zustang/store/goalStore';
import { IActiveGoals } from '../../../hooks/index.type';
import { useAnalytics } from '../../../utils/analytics/useAnalytics';

export const goalHandlerFunctions = () => {

  const initialGoalState: IActiveGoals = {
    values: {
      _id: '',
      name: '',
      category: '',
      percentage: '',
      targetYear: '',
      targetAmount: '',
      targetMonth: '',
      currentAmount: '',
    },
    errors: {
      _id: '',
      name: '',
      category: '',
      percentage: '',
      targetYear: '',
      targetAmount: '',
      targetMonth: '',
      currentAmount: '',
    }
  };

  const [state, setState] = useState<IActiveGoals>(initialGoalState);
  const [loading, setLoading] = useState(false);
  const { saveGoals } = useSaveGoals(state?.values?._id);
  const { deleteGoal } = useDeleteGoal();
  const { setCurrentBottomSheet, selectedGoals } = useGoalsStore();

  // Initialize analytics for goal tracking
  const { logGoalCreated, logGoalEdited, logGoalDeleted } = useAnalytics();

  const handleSave = useCallback(async () => {
    const { newState, valid } = validateSaveGoalsDetails(state);
    setState(newState);
    if (!valid) return;

    setLoading(true);
    try {
      const result = await saveGoals({ values: { ...state.values }, errors: {} });

      if (result && state.values._id) {
        await logGoalCreated(
          result.goal._id,
          result.goal.name || 'Unnamed Goal',
          result?.goal?.targetAmount,
          result?.goal.category || 'not available',
          result.goal.targetDate,
        );
      }
      setCurrentBottomSheet('');
    } catch (e) {
      console.error('Save failed', e);
    } finally {
      setLoading(false);
    }
  }, [state, logGoalCreated, logGoalEdited]);

  const handleEdit = useCallback(async () => {
    const { newState, valid } = validateSaveGoalsDetails(state);
    setState(newState);
    if (!valid) return;

    setLoading(true);
    try {
      const result = await saveGoals({ values: { ...state.values }, errors: {} });
      if (result && state.values._id) {
        await logGoalEdited(
          result.goal._id,
          result.goal.name || 'Unnamed Goal',
          result?.goal?.targetAmount,
          result?.goal.category || 'not available',
          result.goal.targetDate,
        );
      }

      setCurrentBottomSheet('');
    } catch (e) {
      console.error('Edit failed', e);
    } finally {
      setLoading(false);
    }
  }, [state, logGoalEdited]);

  const handleDelete = useCallback(async () => {
    setLoading(true);
    try {
      const goalId = selectedGoals?.values._id;
      const goalName = selectedGoals?.values.name;

      await deleteGoal(goalId);
      if (goalId) {
        await logGoalDeleted(goalId);
        // console.log(`🗑️ Goal deletion tracked in analytics: ${goalName || goalId}`);
      }

    } catch (e) {
      console.error('Delete failed', e);
    } finally {
      setLoading(false);
      setCurrentBottomSheet('');
    }
  }, [selectedGoals, logGoalDeleted]);

  // const handleAddNewGoal = () => {
  //   setState(initialGoalState);
  // };

  return {
    state,
    setState,
    loading,
    handleSave,
    handleEdit,
    handleDelete,
    // handleAddNewGoal
  };
};
