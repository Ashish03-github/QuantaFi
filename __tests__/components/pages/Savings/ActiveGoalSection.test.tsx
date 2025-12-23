import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ActiveGoalSection, { IActiveGoalSection } from '../../../../source/components/pages/Savings/ActiveGoalSection';
import { Provider } from 'react-redux';
import { createMockStore } from '../../../__mocks__/mockStore';
import { IActiveGoals } from '../../../../source/hooks/index.type';
import { useGetActiveGoals } from '../../../../source/hooks';
import useGoalsStore from '../../../../source/zustang/store/goalStore';


jest.mock('../../../../source/theme/variables', () => ({
  __esModule: true,
  Colors: {
    primary: '#000000',
    secondary: '#ffffff',
    text: '#333333',
    // add all color keys used in your styles
  },
  Fonts: {
    fontRegular: 'System',
    fontBold: 'System-Bold',
    // add all font keys used in your styles
  },
  Layout: {
    padding: 10,
    margin: 10,
    flex: 1,
    row: { flexDirection: 'row' },
    center: { alignItems: 'center', justifyContent: 'center' },
    // add all layout values you use
  },
}));

// Correct mock for useGetActiveGoals (named export)
jest.mock('../../../../source/hooks', () => ({
  __esModule: true,
  useGetActiveGoals: jest.fn(),
  useTheme: () => {
    return {
        Colors: {},
        Fonts : {},
        Layout: {},
    };
  },
}));

// Correct mock for useGoalsStore (default export)
jest.mock('../../../../source/zustang/store/goalStore', () => ({
  __esModule: true,
  default: jest.fn(),
}));

const mockSetCurrentBottomSheet = jest.fn();

const activeGoal: IActiveGoals = {
  values: {
    _id: '1',
    name: 'Emergency Fund',
    targetAmount: '50000',
    currentAmount: '20000',
    percentage: '40',
    category: 'Savings',
    targetMonth: 'December',
    targetYear: '2025',
  },
  errors: {
    _id: '',
    name: '',
    targetAmount: '',
    currentAmount: '',
    percentage: '',
    category: '',
    targetMonth: '',
    targetYear: '',
  },
};

const mockGoals = [
  {
    _id: '1',
    name: 'Emergency Fund',
    targetAmount: '50000',
    currentAmount: '20000',
    percentage: '40%',
    category: 'Savings',
    targetMonth: 'December',
    targetYear: '2025',
  },
  {
    _id: '2',
    name: 'Vacation Fund',
    targetAmount: '30000',
    currentAmount: '15000',
    percentage: '50%',
    category: 'Travel',
    targetMonth: 'November',
    targetYear: '2025',
  },
];

const defaultProps: IActiveGoalSection = {
  isLoading: false,
  refresh: false,
  state: activeGoal,
  setState: jest.fn(),
};

const wrapper = (children: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{children}</Provider>);
};

describe('ActiveGoalSection', () => {
  beforeEach(() => {
    (useGetActiveGoals as jest.Mock).mockReturnValue({
      activeGoals: [],
      isActiveGoalsLoading: false,
      getActiveGoals: jest.fn(),
    });

    (useGoalsStore as unknown as jest.Mock).mockReturnValue({
      refreshGoals: false,
      setCurrentBottomSheet: mockSetCurrentBottomSheet,
    });
  });

  it('should render heading and Add Goal button', () => {
    const { getByTestId } = wrapper(<ActiveGoalSection {...defaultProps} />);
    expect(getByTestId('section-heading')).toBeTruthy();
    expect(getByTestId('add-goal-btn')).toBeTruthy();
  });

  it('should render "No active goals" view when list is empty', () => {
    const { getByTestId } = wrapper(<ActiveGoalSection {...defaultProps} />);
    expect(getByTestId('no-goal-section')).toBeTruthy();
  });

  it('should call setCurrentBottomSheet when Add Goal button is pressed', () => {
    const { getByTestId } = wrapper(<ActiveGoalSection {...defaultProps} />);
    fireEvent.press(getByTestId('add-goal-btn'));
    expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith('AddGoal');
  });

    it('should render the list of active goals', () => {
        // mocking response of hook
        (useGetActiveGoals as jest.Mock).mockReturnValue({
            activeGoals: mockGoals,
            isActiveGoalsLoading: false,
            getActiveGoals: jest.fn(),
        });

        const { getByTestId } = wrapper(
            <ActiveGoalSection
            isLoading={false}
            refresh={false}
            state={mockGoals[0]} // ✅ pass a single goal if needed
            setState={jest.fn()}
            />
        );

        expect(getByTestId('active-goal-list-section')).toBeTruthy();

        expect(getByTestId('goal-card-0')).toBeTruthy();
        expect(getByTestId('goal-progress-indicator-0')).toBeTruthy();
        expect(getByTestId('goal-name-0').props.children).toEqual('Emergency Fund');

        expect(getByTestId('goal-card-1')).toBeTruthy();
        expect(getByTestId('goal-progress-indicator-1')).toBeTruthy();
        expect(getByTestId('goal-name-1').props.children).toEqual('Vacation Fund');
    });

});
