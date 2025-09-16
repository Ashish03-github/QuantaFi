import { create } from 'zustand';
import { IActiveGoals } from '../../hooks/index.type';

export const initialGoalState:IActiveGoals = {
    values:{
        _id: '',
        name: '',
        targetAmount: '0',
        currentAmount: '0',
        percentage: '',
        targetMonth: '',
        targetYear: '',
        category: '',
    },
    errors:{
        _id: '',
        name: '',
        targetAmount: '',
        currentAmount: '',
        percentage: '',
        targetMonth: '',
        targetYear: '',
        category: '',
    },
};
interface GoalStore {
    state: IActiveGoals['values'];
    setState: (updater: (prev: IActiveGoals['values']) => IActiveGoals['values']) => void;
    setPartialState: (partial: Partial<IActiveGoals['values']>) => void;

    currentBottomSheet: '' | 'AddGoal' | 'EditGoal' | 'DeleteGoal';
    setCurrentBottomSheet: (sheet: '' | 'AddGoal' | 'EditGoal' | 'DeleteGoal') => void;

    refreshGoals: boolean;
    setRefreshGoals: (status: boolean) => void;
    toggleRefreshGoals: () => void;

    editable: boolean;
    setEditable: (editable: boolean) => void;

    deletable: boolean;
    setDeletable: (deletable: boolean) => void;

    selectedGoals: IActiveGoals;
    setSelectedGoals: (goal: IActiveGoals) => void;
    setPartialSelectedGoals: (partial: Partial<IActiveGoals>) => void;

    resetSelectedGoals: () => void;
}

const useGoalsStore = create<GoalStore>((set) => ({
    state: initialGoalState.values,
    setState: (updater) => set((s) => ({
        state: updater(s.state),
    })),
    setPartialState: (partial) => set((s) => ({
        state: { ...s.state, ...partial },
    })),

    currentBottomSheet: '',
    setCurrentBottomSheet: (sheet) => set({ currentBottomSheet: sheet }),

    refreshGoals: false,
    setRefreshGoals: (status) => set({ refreshGoals: status }),
    toggleRefreshGoals: () => set((s) => ({ refreshGoals: !s.refreshGoals })),

    editable: false,
    setEditable: (editable) => set({ editable }),

    deletable: false,
    setDeletable: (deletable) => set({ deletable }),

    selectedGoals: initialGoalState,
    setSelectedGoals: (goal) => set({ selectedGoals: goal }),
    setPartialSelectedGoals: (partial) => set((s) => ({
        selectedGoals: { ...s.selectedGoals, ...partial },
    })),

    resetSelectedGoals: () => set({ selectedGoals: initialGoalState }),
}));

export default useGoalsStore;
