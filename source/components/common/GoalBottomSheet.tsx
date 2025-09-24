import React from 'react';
import { BillCategories } from '../pages/Bills/AddBills';
import { IActiveGoals } from '../../hooks/index.type';
import DeleteGoalSheet from './DeleteGoalSheet';
import EditGoalDetailsSheet from './EditGoalDetailsSheet';
import AddEditGoalSheet from './AddEditGoalSheet';

interface IGoalBottomSheet {
    onPress: () => void;
    onDeletePress?: () => void
    onClose?: () => void
    type:"Add" | "Edit" | "Delete" | "Edit Goal Details";
    state:IActiveGoals,
    dropDownCategories: BillCategories[];
    isLoading?: boolean
    setState:React.Dispatch<React.SetStateAction<IActiveGoals>>
}

const GoalBottomSheet: React.FC<IGoalBottomSheet> = ({ 
    dropDownCategories,
    onPress,
    onClose,
    type = "Add",
    setState,
    state,
    isLoading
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
