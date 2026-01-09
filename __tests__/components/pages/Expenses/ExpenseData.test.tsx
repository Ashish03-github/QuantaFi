import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { ExpensesData } from '../../../../source/components/pages/Expenses';
import { IExpense } from '../../../../source/hooks/index.type';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

const mockExpense: IExpense = {
    _id: '1',
    category: 'Food',
    amount: 100,
    date: '2025-06-20',
    isCustomCategory: false,
    source: '',
    userId: '12',
    __v: 1,
};

const defaultProps = {
  loading: false,
  showAddBtn: true,
  headingText: 'Test Heading',
  expensesData: {
    expenses: [mockExpense],
    categories: [],
    period: 'This Month',
    message: 'Success',
    success: true,
    totalExpenses: 100,
  },
  buttons: [{label: 'Test Button', onPress: jest.fn()}],
  handleEdit: jest.fn(),
  handleDelete: jest.fn(),
  onAddMore: jest.fn(),
  handlePrevious: jest.fn(),
  handleNext: jest.fn(),
};

const wrapper = (children:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            {children}
        </Provider>
    );
};

describe('ExpensesData', () => {


  it('renders heading and button', () => {
    const {getByTestId} = wrapper(<ExpensesData {...defaultProps} />);
    expect(getByTestId('expenses-heading')).toBeTruthy();
    expect(getByTestId('button-Test Button')).toBeTruthy();
  });

  it('renders loader when loading is true', () => {
    const {getByTestId} = wrapper(
      <ExpensesData {...defaultProps} loading={true} />
    );
    expect(getByTestId('loader')).toBeTruthy();
  });

  it('renders expense item with category and amount', () => {
    const {getByTestId} = wrapper(<ExpensesData {...defaultProps} />);
    expect(getByTestId('expense-category-1').props.children).toBe('Food');
    expect(getByTestId('expense-item-1')).toBeTruthy();
  });

  it('calls handleEdit when edit button is pressed', () => {
    const {getByTestId} = wrapper(<ExpensesData {...defaultProps} />);
    fireEvent.press(getByTestId('edit-button-1'));
    expect(defaultProps.handleEdit).toHaveBeenCalledWith(mockExpense);
  });

  it('calls handleDelete when delete button is pressed', () => {
    const {getByTestId} = wrapper(<ExpensesData {...defaultProps} />);
    fireEvent.press(getByTestId('delete-button-1'));
    expect(defaultProps.handleDelete).toHaveBeenCalledWith(
      '1',
      'Expense of $100 in category Food will be deleted.'
    );
  });

  it('calls navigation handlers on left and right buttons', () => {
    const {getByTestId} = wrapper(<ExpensesData {...defaultProps} />);
    fireEvent.press(getByTestId('previous-button'));
    fireEvent.press(getByTestId('next-button'));
    expect(defaultProps.handlePrevious).toHaveBeenCalled();
    expect(defaultProps.handleNext).toHaveBeenCalled();
  });

  it('calls onAddMore when "Add More" is pressed', () => {
    const {getByTestId} = wrapper(<ExpensesData {...defaultProps} />);
    fireEvent.press(getByTestId('add-more-button'));
    expect(defaultProps.onAddMore).toHaveBeenCalled();
  });

  it('renders fallback text when no expenses are available', () => {
    const props = {
      ...defaultProps,
      expensesData: {
        ...defaultProps.expensesData,
        expenses: [],
      },
    };
    const {getByTestId} = wrapper(<ExpensesData {...props} />);
    expect(getByTestId('no-data-text')).toBeTruthy();
  });

  it('renders total expenses section correctly', () => {
    const {getByTestId} = wrapper(<ExpensesData {...defaultProps} />);
    expect(getByTestId('total-expense-row')).toBeTruthy();
  });
});
