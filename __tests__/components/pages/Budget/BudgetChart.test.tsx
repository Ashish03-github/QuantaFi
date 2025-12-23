import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { BudgetChart } from '../../../../source/components/pages/BudgetTracking';
import BudgetChartSkeleton from '../../../../source/components/pages/BudgetTracking/BudgetChartSkeleton';

jest.mock('../../../../source/hooks/useBudgetSummaryTable', () => () => ({
  getSummaryTableLoading: false,
  getSummaryTable: jest.fn(),
  summaryTableDataFormatted: [{ label: 'Mock', value: 123 }],
}));

jest.mock('../../../../source/hooks/useTheme', () => () => ({
  Colors: {
    green: 'green',
    primaryColor: 'blue',
  },
  Layout: {
    screenWidth: { width: 360 },
  },
  Fonts:{
    fontSize:20,
  },
}));

jest.mock('../../../../source/components/common/Chart', () => {
  return ({ testID }: { testID?: string }) => <></>; // Stub Chart
});

jest.mock('../../../../source/components/common/Dropdown', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return ({ testID, onChange }: any) => (
    <Text testID={testID} onPress={() => onChange({ value: 'custom' })}>
      MockDropdown
    </Text>
  );
});

jest.mock('../../../../source/components/common/DropdownSkeleton', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return () => <Text>Loading...</Text>;
});

jest.mock('../../../../source/components/common/DropdownSkeleton', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return () => <Text testID="dropdown-skeleton">Loading dropdown</Text>;
});

jest.mock('../../../../source/components/pages/BudgetTracking/BudgetChartSkeleton', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return () => <Text testID="chart-skeleton">Loading chart</Text>;
});

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (cb: any) => cb(),
}));

describe('BudgetChart Component', () => {
  const mockSetFilterDates = jest.fn();
  const mockHandleCustomFilter = jest.fn();

  const mockChartData = {
    datasets: [
      {
        values: [1, 2, 3],
        label: 'Sample',
        config: {
          color: 'red',
          circleColor: 'red',
        },
      },
    ],
    xAxisData: ['Jan', 'Feb', 'Mar'],
    success:true,
    message:'Data Fetched',
  };

  it('shows skeletons when getChartDataLoading is true', () => {
    const { getByTestId, queryByTestId } = render(
        <BudgetChart
        chartData={undefined}
        filterDates={{ startDate: '', endDate: '' }}
        setfilterDates={mockSetFilterDates}
        handleCustomFilter={mockHandleCustomFilter}
        getChartDataLoading={true}
        />
    );

    expect(getByTestId('dropdown-skeleton')).toBeTruthy();
    expect(getByTestId('chart-skeleton')).toBeTruthy();
    expect(queryByTestId('chart-dropdown')).toBeNull();
  });

  it('renders chart and dropdown correctly when data is available', () => {
    const { getByTestId } = render(
      <BudgetChart
        chartData={mockChartData}
        filterDates={{ startDate: '2023-01-01', endDate: '2023-06-01' }}
        setfilterDates={mockSetFilterDates}
        handleCustomFilter={mockHandleCustomFilter}
        getChartDataLoading={false}
      />
    );

    expect(getByTestId('chart-dropdown')).toBeTruthy();
  });

  it('calls handleCustomFilter when custom date is selected', () => {
    const { getByTestId } = render(
      <BudgetChart
        chartData={mockChartData}
        filterDates={{ startDate: '2023-01-01', endDate: '2023-06-01' }}
        setfilterDates={mockSetFilterDates}
        handleCustomFilter={mockHandleCustomFilter}
        getChartDataLoading={false}
      />
    );

    fireEvent.press(getByTestId('chart-dropdown'));
    expect(mockHandleCustomFilter).toHaveBeenCalled();
  });

  it('renders start and end date texts when custom is selected', () => {
    const { getByTestId } = render(
      <BudgetChart
        chartData={mockChartData}
        filterDates={{ startDate: '2023-01-01', endDate: '2023-06-01' }}
        setfilterDates={mockSetFilterDates}
        handleCustomFilter={mockHandleCustomFilter}
        getChartDataLoading={false}
      />
    );

    fireEvent.press(getByTestId('chart-dropdown'));

    expect(getByTestId('start-date').props.children).toContain('2023-01-01');
    expect(getByTestId('end-date').props.children).toContain('2023-06-01');
  });
});
