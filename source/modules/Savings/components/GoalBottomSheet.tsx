import React from 'react';
import {BillCategories} from '../../Bills/components/AddBills';
import {IActiveGoals, IGoalBottomSheet} from '../types';
import DeleteGoalSheet from './DeleteGoalSheet';
import EditGoalDetailsSheet from './EditGoalDetailsSheet';
import AddEditGoalSheet from './AddEditGoalSheet';

const GoalBottomSheet: React.FC<IGoalBottomSheet> = ({
  dropDownCategories,
  onPress,
  onClose,
  type = 'Add',
  setState,
  state,
  isLoading,
}) => {
  // Component logic simplified by using separated components
  switch (type) {
    case 'Add':
    case 'Edit':
      return (
        <AddEditGoalSheet
          state={state}
          setState={setState}
          dropDownCategories={dropDownCategories}
          isLoading={isLoading}
          onPress={onPress}
        />
      );
    case 'Delete':
      return (
        <DeleteGoalSheet
          state={state}
          isLoading={isLoading}
          onPress={onPress}
          onClose={onClose}
        />
      );
    case 'Edit Goal Details':
      return (
        <EditGoalDetailsSheet
          state={state}
          setState={setState}
          isLoading={isLoading}
          onPress={onPress}
        />
      );
    default:
      return (
        <AddEditGoalSheet
          state={state}
          setState={setState}
          dropDownCategories={dropDownCategories}
          isLoading={isLoading}
          onPress={onPress}
        />
      );
  }
};

export default React.memo(GoalBottomSheet);
