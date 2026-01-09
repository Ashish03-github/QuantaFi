import React from 'react';
import {render, waitFor} from '@testing-library/react-native';
import DebtChart from '../../../../source/components/pages/Debt/DebtChart';

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useFocusEffect: jest.fn().mockImplementation(cb => cb()),
  };
});

jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: {green: 'green', primaryColor: 'blue'},
    Layout: {},
    Fonts:{
        font500:{
            fontWight:'500',
        },
        font600:{
            fontFamily:'inter',
        },
    },
  }),
  useGetExpensesAgainstBudget: () => ({
    getChartDataLoading: false,
    chartData: true,
  }),
  useGetActiveDebt: () => ({
    getActiveDebts: jest.fn(),
    activeDebt: [{id: 1}],
  }),
}));

const mockChartData = {
  debtChartData: {
    datasets: [
      {
        values: [{y: 1}, {y: 2}],
        label: 'test',
        config: {color: 'blue', circleColor: 'blue'},
      },
    ],
  },
  labels: ['Jan', 'Feb'],
};

jest.mock('../../../../source/hooks/useGetDebtChartData', () => () => mockChartData);

const mockSetFilterDates = jest.fn();
const mockHandleCustomFilter = jest.fn();

describe('DebtChart Component', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders chart and legend items correctly', async () => {
        const {getByTestId} = render(
        <DebtChart
            loading={false}
            filterDates={{startDate: '2024-01-01', endDate: '2024-06-01'}}
            setfilterDates={mockSetFilterDates}
            handleCustomFilter={mockHandleCustomFilter}
        />,
        );

        await waitFor(() => {
        expect(getByTestId('chart-heading')).toBeTruthy();
        expect(getByTestId('legend-snowball')).toBeTruthy();
        expect(getByTestId('legend-avalanche')).toBeTruthy();
        expect(getByTestId('debt-chart')).toBeTruthy();
        });
    });

    it('calls setfilterDates when mounted', async () => {
        render(
        <DebtChart
            loading={false}
            filterDates={{startDate: '', endDate: ''}}
            setfilterDates={mockSetFilterDates}
            handleCustomFilter={mockHandleCustomFilter}
        />,
        );

        await waitFor(() => {
        expect(mockSetFilterDates).toHaveBeenCalled();
        });
    });
});
