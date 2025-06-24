import React from 'react';
import { render } from '@testing-library/react-native';
import GoalsDetailsChart from '../../../../source/components/pages/Savings/GoalsDetailsChart';
import { IGoalById } from '../../../../source/hooks/useGetGoalById';

// Mock styles and formatters
jest.mock('../../../../source/components/pages/Savings/useSavingStyle', () => () => ({
  styles: {
    goalTextAmountContainer: {},
    goalAmountText: {},
    goalAmount: {},
    graphContainer: {},
    savedAmountGraphContainer: {},
    savedTextAndAmountContainer: {},
    savedText: {},
    savedAmountText: {},
    savedAmountLiningContainer: {},
    remainingAmountGraphContainer: {},
    graphLineStyle: {},
  },
}));
jest.mock('../../../../source/utils/formattedText', () => ({
  formatCurrency: (value: string) => `₹${value}`,
}));

// Mock CustomizableSkeleton
jest.mock('../../../../source/components/common', () => ({
  CustomizableSkeleton: () => <></>,
}));

const mockGoal: IGoalById = {
    _id:"1",
    __v:"123",
    name:'Testing Goal',
    userId:'12345',
    category:"Food",
    status:"completed",
    targetMonth:"June",
    targetYear:"2026",
    paymentFrequency:"Monthly",
  percentage: '50%',
  targetAmount: '10000',
  currentAmount: '5000',
};

describe('GoalsDetailsChart Component', () => {
  it('renders loading state with skeleton', () => {
    const { queryByTestId } = render(<GoalsDetailsChart goal={mockGoal} loading={true} />);
    expect(queryByTestId('goal-amount-label')).toBeNull(); // should not render main content
  });

  it('renders goal details correctly', () => {
    const { getByTestId, queryAllByTestId } = render(<GoalsDetailsChart goal={mockGoal} loading={false} />);

    expect(getByTestId('goal-amount-label').props.children).toBe('GOAL AMOUNT');
    expect(getByTestId('goal-amount-value').props.children).toBe('₹10000');
    expect(getByTestId('saved-label').props.children).toBe('SAVED');
    expect(getByTestId('saved-amount').props.children).toContain('₹5000');

    // Check that graph line container is present
    expect(getByTestId('graph-line-container')).toBeTruthy();
  });
});
