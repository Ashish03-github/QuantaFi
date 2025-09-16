import { useState, useCallback } from 'react';
import { IActiveGoals } from '../types';
import { useDeleteGoal, useSaveGoals } from '../hooks';
import useGoalsStore from '../../../zustang/store/goalStore';
import { validateSaveGoalsDetails } from '../../../utils/validations';

export const useGoalHandlerFunctions = () => {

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
    },
  };

  const [state, setState] = useState<IActiveGoals>(initialGoalState);
  const [loading, setLoading] = useState(false);
  const { saveGoals } = useSaveGoals(state?.values?._id);
  const { deleteGoal } = useDeleteGoal();
  const { setCurrentBottomSheet, selectedGoals } = useGoalsStore();

  const handleSave = useCallback(async () => {
    const { newState, valid } = validateSaveGoalsDetails(state);
    setState(newState);
    if (!valid) { return; }

    setLoading(true);
    try {
      await saveGoals({ values: { ...state.values }, errors: {} });
      setCurrentBottomSheet('');
    } catch (e) {
      console.error('Save failed', e);
    } finally {
      setLoading(false);
    }
  }, [state]);

  const handleEdit = useCallback(async () => {
    // console.log("Edit Goal State =>", state)
    const { newState, valid } = validateSaveGoalsDetails(state);
    setState(newState);
    if (!valid) { return; }
    setLoading(true);
    try {
      await saveGoals({ values: { ...state.values }, errors: {} });
      setCurrentBottomSheet('');
    } catch (e) {
      console.error('Edit failed', e);
    } finally {
      setLoading(false);
    }
  }, [state]);

  const handleDelete = useCallback(async () => {
    setLoading(true);
    try {
      const goalId = selectedGoals?.values._id;
      await deleteGoal(goalId);
    } catch (e) {
      console.error('Delete failed', e);
    } finally {
      setLoading(false);
      setCurrentBottomSheet('');
    }
  }, [selectedGoals]);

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
