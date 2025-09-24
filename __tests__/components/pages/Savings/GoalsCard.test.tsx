import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { GoalsCard } from '../../../../source/components/pages/Savings';
import { IActiveGoals } from '../../../../source/hooks/index.type';
import { useNavigation } from '@react-navigation/native';

// ➕ Shared mock functions
const mockSetCurrentBottomSheet = jest.fn();
const mockSetSelectedGoals = jest.fn();
const mockSetState = jest.fn();
const mockNavigate = jest.fn();

// 🔧 Global mocks
jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: {
      primaryColor: '#000000',
      grey: '#cccccc',
    },
    Layout: {},
    Fonts: {},
  }),
}));

jest.mock('../../../../source/components/pages/Savings/useSavingStyle', () => () => ({
  styles: {
    activeGoalsCardContainer: {},
    goalCardContainer: {},
    circularGraphContainer: {},
    goalsDetailsContainer: {},
    goalsMessageContainer: {},
    goalsMessageText: {},
    priceEditAndDeleteContainer: {},
    goalPriceContainer: {},
    regularAmountText: {},
    editAndDeleteContainer: {},
    editButton: {},
    deleteButton: {},
  },
}));

jest.mock('../../../../source/zustang/store/goalStore', () => ({
  __esModule: true,
  default: () => ({
    setCurrentBottomSheet: mockSetCurrentBottomSheet,
    setSelectedGoals: mockSetSelectedGoals,
  }),
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(),
}));

jest.mock('../../../../source/utils/formattedText', () => ({
  formatCurrency: (val: any) => `₹${val}`,
}));

jest.mock('../../../../source/theme/variables', () => ({
  btnOpacity: 0.5,
}));

(useNavigation as jest.Mock).mockReturnValue({
  navigate: mockNavigate,
});

// Dummy goal data
const goal: IActiveGoals['values'] = {
  _id: 'goal1',
  name: 'Test Goal',
  targetAmount: '50000',
  currentAmount: '10000',
  percentage: '20%',
  category: 'Test',
  targetMonth: 'December',
  targetYear: '2025',
};

describe('GoalsCard', () => {
    
    it('renders goal name and progress correctly', () => {
        const { getByTestId } = render(
        <GoalsCard
            item={goal}
            index={0}
            isDeletable
            state={{ values: goal, errors: {} } as IActiveGoals}
            setState={mockSetState}
            testID="goal-card-0"
        />
        );

        expect(getByTestId('goal-card-0')).toBeTruthy();
        expect(getByTestId('goal-name-0').props.children).toBe('Test Goal');
        expect(getByTestId('goal-progress-indicator-0')).toBeTruthy();
    });

    it('navigates to GoalDetails screen on card press', () => {
        const { getByTestId } = render(
        <GoalsCard
            item={goal}
            index={0}
            isDeletable
            state={{ values: goal, errors: {} } as IActiveGoals}
            setState={mockSetState}
            testID="goal-card-0"
        />
        );

        // This assumes TouchableOpacity has testID="goal-card-0"
        fireEvent.press(getByTestId('goal-card-0'));
        expect(mockNavigate).toHaveBeenCalledWith('GoalDetails', { id: 'goal1' });
    });

    it('calls setCurrentBottomSheet and setState on edit button press', () => {
        const { getByTestId } = render(
        <GoalsCard
            item={goal}
            index={0}
            isDeletable
            state={{ values: goal, errors: {} } as IActiveGoals}
            setState={mockSetState}
            testID="goal-card-0"
        />
        );

        fireEvent.press(getByTestId('edit-goal-btn'));
        expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith('EditGoal');
        expect(mockSetState).toHaveBeenCalled();
    });

    it('calls setSelectedGoals and setState on delete button press', () => {
        const { getByTestId } = render(
        <GoalsCard
            item={goal}
            index={0}
            isDeletable
            state={{ values: goal, errors: {} } as IActiveGoals}
            setState={mockSetState}
            testID="goal-card-0"
        />
        );

        fireEvent.press(getByTestId('delete-goal-btn'));
        expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith('DeleteGoal');
        expect(mockSetSelectedGoals).toHaveBeenCalled();
        expect(mockSetState).toHaveBeenCalled();
    });
});
