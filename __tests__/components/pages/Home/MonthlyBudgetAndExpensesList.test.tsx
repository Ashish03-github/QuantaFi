import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { MonthlyBudgetAndExpensesList } from '../../../../source/components/pages/Home';
import * as hook from '../../../../source/hooks/useGetBudgetVsExpenses';
import { getPastYearMonthRange } from '../../../../source/utils/helper';
import { CustomizableSkeleton } from '../../../../source/components/common';
import useGetBudgetVsExpenses from '../../../../source/hooks/useGetBudgetVsExpenses';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';


let hookDir = require('../../../../source/hooks');
jest.mock( hookDir, () => ({
  useTheme: () => ({
    Colors: {
      backgroundColor2: '#e0e0e0',
      primaryColor: '#6200ee',
      white: '#ffffff',
      grey: '#cccccc',
      lightGrey: '#999999',
    },
    Fonts: {
      font600: {},
      defaultFontSize: { fontSize: 14 },
      mediumFontSize: { fontSize: 16 },
    },
    Layout: {},
  }),
}));

jest.mock('../../../../source/hooks/useGetBudgetVsExpenses', () => ({
  __esModule: true,
  default: jest.fn(),
}));
let monthCardDir = require('../../../../source/components/pages/Home/MonthlyCard');
jest.mock( monthCardDir , () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({ cardData }: any) => <Text>{cardData?.month || 'MockCard'}</Text>;
});

let skeletonDir = require('../../../../source/components/common/CustomizableSkeleton');
jest.mock( skeletonDir , () => {
  const React = require('react');
  const { Text } = require('react-native');
  return () => <Text> Skeleton </Text>;
});

// Dummy api data
const sampleData = [
{
    month: 'January',
    year: 2024,
    totalBudget: 1000,
    totalExpenses: 1200,
},
{
    month: 'February',
    year: 2024,
    totalBudget: 1000,
    totalExpenses: 1000,
},
{
    month: 'March',
    year: 2024,
    totalBudget: 1000,
    totalExpenses: 800,
},
];

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};

describe('MonthlyBudgetAndExpensesList', () => {
  const mockGetBudgetVsExpenses = jest.fn();

  beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date('2025-06-01'));
  });

  beforeEach(() => {
    jest.clearAllMocks();

    (useGetBudgetVsExpenses as jest.Mock).mockReturnValue({
      getBudgetVsExpenses: mockGetBudgetVsExpenses,
      budgetVsExpensesData: sampleData,
    });
  });

  it('renders loading skeleton when loading is true', () => {
    const { getByTestId } = wrapper(<MonthlyBudgetAndExpensesList loading={true} />);
    expect(getByTestId('loading-skeleton-0')).toBeTruthy();
    expect(getByTestId('loading-skeleton-1')).toBeTruthy();
    expect(getByTestId('loading-skeleton-2')).toBeTruthy();
  });

  it('renders monthly cards when data is available and loading is false', async () => {
    const { getByText, queryByText } = wrapper(<MonthlyBudgetAndExpensesList loading={false} />);

    await waitFor(() => {
      expect(getByText('January')).toBeTruthy();
      expect(getByText('February')).toBeTruthy();
      expect(getByText('March')).toBeTruthy();
      expect(queryByText('Skeleton')).toBeNull();
    });
  });
});
