import React, {useCallback, useMemo} from 'react';
import {IActiveGoals} from '../types';
import {BillCategories} from '../../../components/pages/Bills/AddBills';
import useGoalsStore from '../../../zustang/store/goalStore';
import {useFocusEffect} from '@react-navigation/native';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';
import {scale} from '../../../theme/scale';
import GoalBottomSheet from '../../../components/common/GoalBottomSheet';

interface GoalBottomSheetManagerProps {
  state: IActiveGoals;
  setState: React.Dispatch<React.SetStateAction<IActiveGoals>>;
  dropDownCategories: BillCategories[];
  onSaveGoals: () => Promise<void>;
  onEditGoalPress: () => Promise<void>;
  onDeleteGoalPress: () => Promise<void>;
  loading: boolean;
}

const GoalBottomSheetManager = ({
  state,
  loading,
  setState,
  onSaveGoals,
  onEditGoalPress,
  onDeleteGoalPress,
  dropDownCategories,
}: GoalBottomSheetManagerProps) => {
  const {currentBottomSheet, setCurrentBottomSheet} = useGoalsStore();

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

  // Reset state when AddGoal sheet opens
  useFocusEffect(
    useCallback(() => {
      if (currentBottomSheet === 'AddGoal') {
        setState(initialGoalState);
        CrashReporter.logEvent('Bottom Sheet Opened', {type: 'AddGoal'});
      }
      if (currentBottomSheet === 'EditGoal') {
        CrashReporter.logEvent('Bottom Sheet Opened', {type: 'EditGoal'});
      }
      if (currentBottomSheet === 'DeleteGoal') {
        CrashReporter.logEvent('Bottom Sheet Opened', {type: 'DeleteGoal'});
      }
    }, [currentBottomSheet]),
  );

  const bottomSheetProps = useMemo(() => {
    let content: JSX.Element | null = <></>;
    let height = scale(500);
    let title = '';

    const handleClose = () => {
      setCurrentBottomSheet('');
      CrashReporter.logEvent('Bottom Sheet Closed', {type: currentBottomSheet});
    };

    // Wrap actions with logging
    const handleSave = async () => {
      CrashReporter.logEvent('Save Goal Pressed');
      try {
        await onSaveGoals();
        CrashReporter.logEvent('Save Goal Success', {goalId: state.values._id});
      } catch (error) {
        CrashReporter.logEvent('Save Goal', {
          reason: 'Failed to save goal',
        });
      }
    };

    const handleEdit = async () => {
      CrashReporter.logEvent('Edit Goal Pressed');
      try {
        await onEditGoalPress();
        CrashReporter.logEvent('Edit Goal Success', {goalId: state.values._id});
      } catch (error) {
        CrashReporter.logEvent('Edit Goal', {reason: 'Failed to edit goal'});
      }
    };

    const handleDelete = async () => {
      CrashReporter.logEvent('Delete Goal Pressed');
      try {
        await onDeleteGoalPress();
        CrashReporter.logEvent('Delete Goal Success', {
          goalId: state.values._id,
        });
      } catch (error) {
        CrashReporter.logEvent('Delete Goal', {
          reason: 'Failed to delete goal',
        });
      }
    };

    switch (currentBottomSheet) {
      case 'AddGoal':
        title = 'Let’s create your saving goal!';
        content = (
          <GoalBottomSheet
            type="Add"
            state={state}
            setState={setState}
            isLoading={loading}
            onPress={handleSave}
            dropDownCategories={dropDownCategories}
          />
        );
        break;
      case 'EditGoal':
        title = 'Let’s edit your saving goal!';
        content = (
          <GoalBottomSheet
            type="Edit"
            state={state}
            setState={setState}
            onPress={handleEdit}
            dropDownCategories={dropDownCategories}
          />
        );
        break;
      case 'DeleteGoal':
        title = 'Are you sure to delete this saving goal?';
        content = (
          <GoalBottomSheet
            type="Delete"
            state={state}
            setState={setState}
            isLoading={loading}
            dropDownCategories={[]}
            onClose={handleClose}
            onPress={handleDelete}
          />
        );
        height = scale(260);
        break;
    }

    return {
      title,
      content,
      height,
      show: !!currentBottomSheet,
      handleClose,
    };
  }, [currentBottomSheet, state, setState, loading, dropDownCategories]);

  return bottomSheetProps;
};

export default GoalBottomSheetManager;
