import { useState, useCallback } from 'react';
import { validateSaveGoalsDetails } from '../../../utils/validations';
import useSaveGoals from '../../../hooks/useSaveGoals';
import useDeleteGoal from '../../../hooks/useDeleteGoal';
import useGoalsStore from '../../../zustang/store/goalStore';
import { IActiveGoals } from '../../../hooks/index.type';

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

  const handleSave = useCallback(async () => {
    const { newState, valid } = validateSaveGoalsDetails(state);
    setState(newState);
    if (!valid) return;

    setLoading(true);
    try {
      const result = await saveGoals({ values: { ...state.values }, errors: {} });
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
    if (!valid) return;
    setLoading(true);
    try {
      const result = await saveGoals({ values: { ...state.values }, errors: {} });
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
