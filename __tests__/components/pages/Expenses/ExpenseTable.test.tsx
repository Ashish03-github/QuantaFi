import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { ExpenseTable } from '../../../../source/components/pages/Expenses';
import { BudgetTableProps } from '../../../../source/components/pages/Expenses/ExpenseTable';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';


const mockSetSelectedCategory = jest.fn();
const mockSetSelectedRange = jest.fn();

const defaultProps: BudgetTableProps = {
  expenseCategories: ['Food', 'Travel'],
  getSummaryTableLoading: false,
  summaryTableDataFormatted: [['2025-01-01', 'Food', 500]],
  selectedCategory: 'Food',
  setSelectedCategory: jest.fn(),
  selectedRange: '30days',
  setSelectedRange: jest.fn(),
};

const wrapper = (children:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            {children}
        </Provider>
    );
};

describe('ExpenseTable', ()=>{

    it('renders correctly with all props', ()=>{
        const {getByTestId } = wrapper(<ExpenseTable {...defaultProps} />);

        expect(getByTestId('expense-table')).toBeTruthy();
        expect(getByTestId('section-heading')).toHaveTextContent('Expense history');
        expect(getByTestId('category-dropdown')).toBeTruthy();
        expect(getByTestId('month-dropdown')).toBeTruthy();
        expect(getByTestId('expense-history-table')).toBeTruthy();

        // Table content
        expect(getByTestId('table-cell-0-0')).toHaveTextContent('2025-01-01');
        expect(getByTestId('table-cell-0-1')).toHaveTextContent('Food');
        expect(getByTestId('table-cell-0-2')).toHaveTextContent('500');
    });

    it('renders loading skeletons when getSummaryTableLoading is true', ()=>{
        const { getByTestId } = wrapper(
            <ExpenseTable {...defaultProps} getSummaryTableLoading={true} />
        );

        const skeletonLoader1 = getByTestId('customizable-skeleton-1-0');
        expect(skeletonLoader1).toBeTruthy();

        const skeletonLoader2 = getByTestId('customizable-skeleton-2-0');
        expect(skeletonLoader2).toBeTruthy();

        const tableSkeleton = getByTestId('table-skeleton');
        expect(tableSkeleton).toBeTruthy();
    });

    it('calls setSelectedCategory when a new category is selected', ()=>{
        const setSelectedCategory = jest.fn();
        const { getByTestId } = wrapper(
            <ExpenseTable
                {...defaultProps}
                setSelectedCategory={setSelectedCategory}
            />
        );

        fireEvent(getByTestId('category-dropdown'), 'onChange', { value:'Travel' });
        expect(setSelectedCategory).toHaveBeenCalledWith('Travel');
    });

    it('calls setSelectedRange when a new range is selected', ()=>{
        const setSelectedRange = jest.fn();
        const { getByTestId } = wrapper(
            <ExpenseTable {...defaultProps} setSelectedRange={setSelectedRange} />
        );

        fireEvent(getByTestId('month-dropdown'), 'onChange', { value:'1Year'});
        expect(setSelectedRange).toHaveBeenCalledWith('1Year');
    });

    it('does not render anything if expenseCategories is empty', ()=>{
        const { getByTestId, queryByTestId } = wrapper(<ExpenseTable {...defaultProps} expenseCategories={[]} />);

        expect(getByTestId('expense-table')).toBeTruthy();
        expect(queryByTestId('section-heading')).toBeNull();
        expect(queryByTestId('category-dropdown')).toBeNull();
        expect(queryByTestId('month-dropdown')).toBeNull();
        expect(queryByTestId('expense-history-table')).toBeNull();
    });

});
