import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { AddEditBudget } from '../../../../source/components/pages/BudgetTracking';
import { useTheme } from '../../../../source/hooks';

jest.mock('../../../../source/hooks',()=>({
    useTheme:()=>{
        return {
            Colors:{},
            Fonts:{},
            Layout:{
                screenWidth:{
                    width : 370,
                },
            },
        };
    },
}));

describe('AddEditBudget Component', () => {
  const mockSetCurrentBudgetItem = jest.fn();
  const mockSetCustomCategoryName = jest.fn();
  const mockHandleSaveBudget = jest.fn();

  const defaultProps = {
    disabled: false,
    customCategoryName: {
      value: '',
      error: '',
    },
    setCustomCategoryName: mockSetCustomCategoryName,
    currentBudgetItem: {
      category: '',
      budget: '200',
    },
    setCurrentBudgetItem: mockSetCurrentBudgetItem,
    activeCategories: [
      { label: 'Food', value: 'food' },
      { label: 'Travel', value: 'travel' },
      { label: 'Add New', value: 'addNew' },
    ],
    handleSaveBudget: mockHandleSaveBudget,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders budget input with correct value', () => {
    const { getByTestId } = render(<AddEditBudget {...defaultProps} />);
    const input = getByTestId('budget-input');
    expect(input.props.value).toBe('200');
  });

  it('increments budget when increment button is pressed', () => {
    const { getByTestId } = render(<AddEditBudget {...defaultProps} />);
    fireEvent(getByTestId('budget-input'), 'onIncrement');
    expect(getByTestId('budget-input').props.value).toBe('200');
    expect(mockSetCurrentBudgetItem).toHaveBeenCalledWith(expect.any(Function));
  });

  it('decrements budget when decrement button is pressed', () => {
    const { getByTestId } = render(<AddEditBudget {...defaultProps} />);
    fireEvent(getByTestId('budget-input'), 'onDecrement');
    expect(mockSetCurrentBudgetItem).toHaveBeenCalledWith(expect.any(Function));
  });

  it('updates category when dropdown changes', () => {
    const { getByTestId } = render(<AddEditBudget {...defaultProps} />);
    fireEvent(getByTestId('category-dropdown'), 'onChange', { value: 'food' });
    expect(mockSetCurrentBudgetItem).toHaveBeenCalledWith(expect.any(Function));
  });

  it('shows new category input when "addNew" is selected', () => {
    const props = {
      ...defaultProps,
      currentBudgetItem: {
        ...defaultProps.currentBudgetItem,
        category: 'addNew',
      },
    };
    const { getByTestId } = render(<AddEditBudget {...props} />);
    expect(getByTestId('new-category-input')).toBeTruthy();
  });

  it('calls handleSaveBudget on button press', () => {
    const { getByTestId } = render(<AddEditBudget {...defaultProps} />);
    fireEvent.press(getByTestId('save-button'));
    expect(mockHandleSaveBudget).toHaveBeenCalled();
  });
});
