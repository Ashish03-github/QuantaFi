import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import GoalsHistory from '../../../../source/components/pages/Savings/GoalsHistory';
import useGetGoalsHistory from '../../../../source/hooks/useGetGoalsHistory';
import { Text } from 'react-native';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

jest.mock('../../../../source/components/pages/Savings/useSavingStyle', () => () => ({
  styles: {
    goalHistoryContainer: {},
    history_dropdownContainer: {},
    historyText: {},
    dropdownErrorText: {},
    dropdownCategoriesText: {},
    historyDropdownContainer: {},
    goal_amountContainer: {},
    historyItemContainer: {},
    itemHistoryMessageText: {},
    itemHistoryAmountText: {},
    goalsMessageText: {},
    noGoalsHistoryContainer: {},
    noGoalsHistoryText: {},
  },
}));

jest.mock('../../../../assets/icons', () => ({
  DropdownIcon: () => null,
}));

jest.mock('../../../../source/components/common/Dropdown', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: ({ onChange }) => (
      <Text testID="mock-dropdown" onPress={() => onChange({ value: 'completed' })}>
        Mock Dropdown
      </Text>
    ),
  };
});

jest.mock('../../../../source/components/pages/Savings/index', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    GoalsHistorySkeleton: () => <Text testID="skeleton-loader">Loading...</Text>,
  };
});

jest.mock('../../../../source/hooks/useGetGoalsHistory');


const mockUseGetGoalsHistory = useGetGoalsHistory as jest.Mock;

const wrapper = (children: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{children}</Provider>);
};

describe('GoalsHistory Component', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading skeleton when isGoalsHistoryLoading is true', () => {
    mockUseGetGoalsHistory.mockReturnValue({
      goalsHistory: [],
      isGoalsHistoryLoading: true,
      getGoalsHistory: jest.fn(),
    });

    const { getByTestId } = wrapper(<GoalsHistory isLoading={false} />);
    expect(getByTestId('skeleton-loader')).toBeTruthy();
  });

  it('renders no history message when no data is available', async () => {
    mockUseGetGoalsHistory.mockReturnValue({
      goalsHistory: [],
      isGoalsHistoryLoading: false,
      getGoalsHistory: jest.fn(),
    });

    const { getByTestId, getByText } = wrapper(<GoalsHistory isLoading={false} />);

    expect(getByTestId('goal-history-section')).toBeTruthy();
    expect(getByTestId('no-data-section')).toBeTruthy();
    expect(getByText('We couldn’t find any in progress goal.')).toBeTruthy();
  });

  it('renders goals history list when data is available', () => {
    const mockData = [
      { name: 'Goal 1', currentAmount: 5000, targetAmount: 10000 },
      { name: 'Goal 2', currentAmount: 2000, targetAmount: 8000 },
    ];

    mockUseGetGoalsHistory.mockReturnValue({
      goalsHistory: mockData,
      isGoalsHistoryLoading: false,
      getGoalsHistory: jest.fn(),
    });

    const { getByTestId, getByText, queryByTestId } = wrapper(<GoalsHistory isLoading={false} />);

    expect(getByTestId('goal-history-section')).toBeTruthy();
    expect(getByTestId('goals-history-list')).toBeTruthy();
    expect(queryByTestId('no-data-section')).toBeNull();

    expect(getByText('Goal 1')).toBeTruthy();
    expect(getByText('Goal 2')).toBeTruthy();
  });

  it('calls handleStatusChange when dropdown is used', async () => {
    const mockGetGoalsHistory = jest.fn();

    mockUseGetGoalsHistory.mockReturnValue({
      goalsHistory: [],
      isGoalsHistoryLoading: false,
      getGoalsHistory: mockGetGoalsHistory,
    });

    const { getByTestId } = wrapper(<GoalsHistory isLoading={false} />);
    const dropdown = getByTestId('mock-dropdown');

    fireEvent.press(dropdown);

    await waitFor(() => {
      expect(mockGetGoalsHistory).toHaveBeenCalled();
    });
  });
});
