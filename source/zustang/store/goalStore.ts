import { create } from 'zustand';

export const initialGoalState: IGoalStateProps = {
    amount: { value: '0', error: '', numericValue: 0 },
    category: { value: '', error: '' },
    month: { value: '', error: '' },
    year: { value: '', error: '' },
};

interface IGoalStateProps {
    id?: string;
    amount: { value: string, error: string, numericValue: number | string },
    category: { value: string, error: string },
    month: { value: string, error: string },
    year: { value: string, error: string },
}

interface GoalStore {
    state: IGoalStateProps;
    setState: (updater: (prev: IGoalStateProps) => IGoalStateProps) => void;
    setPartialState: (partial: Partial<IGoalStateProps>) => void;

    currentBottomSheet: '' | 'AddGoal' | 'EditGoal' | 'DeleteGoal';
    setCurrentBottomSheet: (sheet: '' | 'AddGoal' | 'EditGoal' | 'DeleteGoal') => void;

    refreshGoals: boolean;
    setRefreshGoals: (status: boolean) => void;
    toggleRefreshGoals: () => void;

    editable: boolean;
    setEditable: (editable: boolean) => void;

    deletable: boolean;
    setDeletable: (deletable: boolean) => void;

    selectedGoals: IGoalStateProps;
    setSelectedGoals: (goal: IGoalStateProps) => void;
    setPartialSelectedGoals: (partial: Partial<IGoalStateProps>) => void;

    resetSelectedGoals: () => void;
}

const useGoalsStore = create<GoalStore>((set) => ({
    state: initialGoalState,
    setState: (updater) => set((s) => ({
        state: updater(s.state)
    })),
    setPartialState: (partial) => set((s) => ({
        state: { ...s.state, ...partial }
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
        selectedGoals: { ...s.selectedGoals, ...partial }
    })),

    resetSelectedGoals: () => set({ selectedGoals: initialGoalState })
}));

export default useGoalsStore;
