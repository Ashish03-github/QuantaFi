import { useState, useCallback } from 'react';
import { validateSaveGoalsDetails } from '../../../utils/validations';
import useSaveGoals from '../../../hooks/useSaveGoals';
import useDeleteGoal from '../../../hooks/useDeleteGoal';
import { initialGoalState } from '../../../zustang/store/goalStore';
import useGoalsStore from '../../../zustang/store/goalStore';

export const goalHandlerFunctions = () => {
  const [state, setState] = useState(initialGoalState);
  const [loading, setLoading] = useState(false);
  const { saveGoals } = useSaveGoals(state?.values?._id);
  const { deleteGoal } = useDeleteGoal();
  const { setCurrentBottomSheet, selectedGoals } = useGoalsStore();

  const handleSave = useCallback(async () => {
    const { newState, valid } = validateSaveGoalsDetails(state);
    setState(newState);
    if (!valid) return;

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
    const { newState, valid } = validateSaveGoalsDetails(state);
    setState(newState);
    if (!valid) return;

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
      await deleteGoal(selectedGoals?.values._id);
    } catch (e) {
      console.error('Delete failed', e);
    } finally {
      setLoading(false);
      setCurrentBottomSheet('');
    }
  }, [selectedGoals]);

  return {
    state,
    setState,
    loading,
    handleSave,
    handleEdit,
    handleDelete,
  };
};
