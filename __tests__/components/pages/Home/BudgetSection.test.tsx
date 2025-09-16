import React from 'react';
import {render, fireEvent, waitFor} from '@testing-library/react-native';
import BudgetSection from '../../../../source/components/pages/Home/BudgetSection';
import useGetBudgetSummary from '../../../../source/hooks/useGetBudgetSummary';
import useTheme from '../../../../source/hooks/useTheme';

// Mock theme
jest.mock('../../../../source/hooks/useTheme', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    Colors: { primary: '#000' },
  })),
}));

// Mock styles
jest.mock('../../../../source/components/pages/Home/useDashboardStyle', () => ({
  __esModule: true,
  default: () => ({
    styles: {
      budgetSectionContainer: {},
      budgetSectionHeadingAndDropdownContainer: {},
      sectionHeadingText: {},
      dropdownStyle: {},
      dropdownContainerStyle: {},
      noRecentExpenseText: {},
      budgetGraphSectionContainer: {},
      graphItemsContainer: {},
    },
  }),
}));

// Mock Dropdown icon
let iconDir = require('../../../../assets/icons');
jest.mock('../../../../source/components/common/Dropdown', () => {
    const React = require('react');
    const { Text } = require('react-native');
  return {
    __esModule: true,
    default: ({onChange, data, value}:{onChange:any, data:any, value:any}) => (
      <Text testID="mockDropdown" onPress={() => onChange({label: 'January', value: 'January'})}>
        {value}
      </Text>
    ),
  };
});

// Mock Dropdown component
// jest.mock('../../../../source/components/common/Dropdown', () => ({
//   Dropdown: ({onChange, data, value}) => {
//     const React = require('react')
//     const { Text } = require('react-native')
//     return (
//       <Text
//         testID="mockDropdown"
//         onPress={() => onChange({label: 'January', value: 'January'})}>
//         {value}
//       </Text>
//     );
//   },
// }));

jest.mock('../../../../source/components/common/Dropdown', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: ({onChange, value}:{onChange:any, value:any}) => (
      <Text testID="mockDropdown" onPress={() => onChange({label: 'January', value: 'January'})}>
        {value}
      </Text>
    ),
  };
});

// Mock subcomponents
jest.mock('../../../../source/components/pages/Home/BudgetCircularChart', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return () => <Text testID="mockCircularChart">Chart</Text>;
});

jest.mock('../../../../source/components/pages/Home/BudgetCategoryItem', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({item}:{item:any}) => <Text testID="mockCategoryItem">{item.name}</Text>;
});

jest.mock('../../../../source/components/pages/Home/BudgetSectionSkeleton', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return () => <Text testID="mockSkeleton">Loading...</Text>;
});

// Mock hook
jest.mock('../../../../source/hooks/useGetBudgetSummary');
const mockUseGetBudgetSummary = useGetBudgetSummary as jest.Mock;

describe('BudgetSection', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders skeleton when loading is true and data is loading', () => {
    mockUseGetBudgetSummary.mockReturnValue({
      budgetSummary: [],
      getBudgetSummary: jest.fn(),
      isBudgetSummaryLoading: true,
    });

    const { getByTestId } = render(<BudgetSection loading={true} />);
    expect(getByTestId('mockSkeleton')).toBeTruthy();
  });

  it('renders no data message when budget summary is empty', () => {
    mockUseGetBudgetSummary.mockReturnValue({
      budgetSummary: [],
      getBudgetSummary: jest.fn(),
      isBudgetSummaryLoading: false,
    });

    const {getByText} = render(<BudgetSection loading={false} />);
    expect(getByText('No data available for this month.')).toBeTruthy();
  });

  it('renders circular chart and categories when data is available', () => {
    mockUseGetBudgetSummary.mockReturnValue({
      budgetSummary: [
        {name: 'Food', amount: 100},
        {name: 'Rent', amount: 500},
        {name: 'Utilities', amount: 150},
      ],
      getBudgetSummary: jest.fn(),
      isBudgetSummaryLoading: false,
    });

    const {getByTestId, getAllByTestId} = render(<BudgetSection loading={false} />);
    expect(getByTestId('mockCircularChart')).toBeTruthy();
    expect(getAllByTestId('mockCategoryItem')).toHaveLength(3);
  });

  it('changes selected month via dropdown', async () => {
    mockUseGetBudgetSummary.mockReturnValue({
      budgetSummary: [],
      getBudgetSummary: jest.fn(),
      isBudgetSummaryLoading: false,
    });

    const {getByTestId} = render(<BudgetSection loading={false} />);
    fireEvent.press(getByTestId('mockDropdown'));
    await waitFor(() => {
      expect(getByTestId('mockDropdown').props.children).toBe('January');
    });
  });
});
