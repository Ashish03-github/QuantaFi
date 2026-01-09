import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { ExpenseChart } from '../../../../source/components/pages/Expenses';
import { ExpenseChartProps } from '../../../../source/components/pages/Expenses/ExpenseChart';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import { Animated } from 'react-native';


jest.mock('react-native-gifted-charts', () => {
  return {
    BarChart: ({testID}: any) => <></>,
  };
});

Animated.timing = jest.fn(() => ({
  start: jest.fn(),
}));

const mockSetFilterDates = jest.fn();

const mockChartData = {
  xAxisData: ['Jan', 'Feb', 'Mar'],
  data: {
    barData: {
      dataSets: [{values: [{y: 100}, {y: 200}, {y: 150}]}],
    },
    lineData: {
      dataSets: [{values: [{y: 120}, {y: 180}, {y: 160}]}],
    },
  },
};

const wrapper = (children:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            {children}
        </Provider>
    );
};

describe('ExpenseChart', ()=>{

    it('renders loading state with skeletons', ()=>{
        const { getByTestId } = wrapper(
            <ExpenseChart
                chartData={mockChartData}
                getChartDataLoading={true}
                setfilterDates={mockSetFilterDates}
            />
        );

        expect(getByTestId('dropdown-skeleton')).toBeTruthy();
        expect(getByTestId('budget-chart-skeleton')).toBeTruthy();
    });

    it('renders the chart with data', ()=> {
        const { getByTestId, queryByTestId } = wrapper(
            <ExpenseChart
                chartData={mockChartData}
                getChartDataLoading={false}
                setfilterDates={mockSetFilterDates}
            />
        );

        expect(getByTestId('expense-chart-section')).toBeTruthy();
        expect(getByTestId('expense-chart-heading').props.children).toBe('Expenses');
        expect(getByTestId('month-dropdown')).toBeTruthy();
        expect(queryByTestId('budget-chart-skeleton')).toBeNull();
    });

    it('renders legends correctly', ()=>{
        const { getByTestId } = wrapper(
            <ExpenseChart
                chartData={mockChartData}
                getChartDataLoading={false}
                setfilterDates={mockSetFilterDates}
            />
        );

        expect(getByTestId('budget-legend')).toBeTruthy();
        expect(getByTestId('expense-legend')).toBeTruthy();
    });

    it('updates date filter on dropdown change', async () => {
        const { getByTestId, getByText } = wrapper(
            <ExpenseChart
                chartData={mockChartData}
                getChartDataLoading={false}
                setfilterDates={mockSetFilterDates}
            />
        );

        // Find dropdown
        const dropdown = getByTestId('month-dropdown');
        // Open dropdown by press
        fireEvent.press(dropdown);
        // find the option from dropdown list
        await waitFor(() => getByText('Last 6 months'));
        // select the desired option from dropdown list
        fireEvent.press(getByText('Last 6 months'));

        expect(mockSetFilterDates).toHaveBeenCalled();
    });

    it('does not render anything if no chart data', ()=>{
        const { queryByTestId } = wrapper(
            <ExpenseChart
                chartData={[]}
                getChartDataLoading={false}
                setfilterDates={mockSetFilterDates}
            />
        );

        expect(queryByTestId('expense-chart-section')).toBeNull();
    });
});
