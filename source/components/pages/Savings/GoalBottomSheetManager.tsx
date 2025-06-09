import React, { useCallback, useMemo } from 'react';
import { scale } from '../../../theme/scale';
import GoalBottomSheet from '../../common/GoalBottomSheet';
import useGoalsStore from '../../../zustang/store/goalStore';
import { IActiveGoals } from '../../../hooks/index.type';
import { BillCategories } from '../Bills/AddBills';
import { useFocusEffect } from '@react-navigation/native';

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
  const { currentBottomSheet, setCurrentBottomSheet } = useGoalsStore();

  const initialGoalState: IActiveGoals = {
    values: {
      _id: '',
      name: '',
      category: '',
      percentage:'',
      targetYear:'',
      targetAmount: '',
      targetMonth: '',
      currentAmount:'',
    },
    errors: {
      _id: '',
      name: '',
      category: '',
      percentage:'',
      targetYear:'',
      targetAmount: '',
      targetMonth: '',
      currentAmount:'',
    }
  };

  useFocusEffect(
    useCallback(()=>{
      if (currentBottomSheet === "AddGoal") {
        setState(initialGoalState);
    }
    },[currentBottomSheet])
  )

  const bottomSheetProps = useMemo(() => {
    let content: JSX.Element | null = <></>;
    let height = scale(500);
    let title = '';

    const handleClose = () => setCurrentBottomSheet('');

    switch (currentBottomSheet) {
      case 'AddGoal':
        title = 'Let’s create your saving goal!';
        content = (
          <GoalBottomSheet
            type="Add"
            state={state}
            setState={setState}
            isLoading={loading}
            onPress={onSaveGoals}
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
            onPress={onEditGoalPress}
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
            onPress={onDeleteGoalPress}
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
  }, [currentBottomSheet, state, setState, loading]);

  return bottomSheetProps;
};

export default GoalBottomSheetManager;
