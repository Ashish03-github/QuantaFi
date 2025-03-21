import { create } from 'zustand'

const initialGoalState: IGoalStateProps = {
    amount: { value: '0', error: '', numericValue: 0 },
    category: { value: '', error: '' },
    month: { value: '', error: '' },
    year: { value: '', error: '' },
};

interface IGoalStateProps {
    amount: { value: string, error: string, numericValue: number | string },
    category: { value: string, error: string },
    month: { value: string, error: string },
    year: { value: string, error: string },
}

interface GoalStore {
    state: IGoalStateProps;
    setState: (updater: (prev: IGoalStateProps) => IGoalStateProps) => void;

    currentBottomSheet: '' | 'AddGoal' | 'EditGoal' | 'DeleteGoal' ;
    setCurrentBottomSheet: (sheet: '' | 'AddGoal' | 'EditGoal' | 'DeleteGoal') => void;

    refreshGoals: boolean;
    toggleRefreshGoals: () => void;

    editable: boolean;
    setEditable: (editable: boolean) => void;

    deletable: boolean;
    setDeletable: (deletable: boolean) => void;

    selectedGoals: IGoalStateProps;
    setSelectedGoals: (goal: IGoalStateProps) => void;

    resetSelectedGoals: () => void;

}

const useGoalsStore = create<GoalStore>((set) => ({
    state: {
        amount: { value: '0', error: '', numericValue: 0 },
        category: { value: '', error: '' },
        month: { value: '', error: '' },
        year: { value: '', error: '' },
    },
    setState: (newState) => set((s) => ({
        state: { ...s.state, ...newState }
    })),

    currentBottomSheet: '',
    setCurrentBottomSheet: (sheet) => set({ currentBottomSheet: sheet }),

    refreshGoals: false,
    toggleRefreshGoals: () => set((s) => ({ refreshGoals: !s.refreshGoals })),

    editable: false,
    setEditable: (editable) => set({ editable }),

    selectedGoals: {
        amount: { value: '0', error: '', numericValue: 0 },
        category: { value: '', error: '' },
        month: { value: '', error: '' },
        year: { value: '', error: '' },
    },
    setSelectedGoals: (goal) => set({ selectedGoals: goal }),

    deletable: false,
    setDeletable: (deletable) => set({ deletable }),

    resetSelectedGoals: () => set({ selectedGoals: initialGoalState })
}));

export default useGoalsStore;
