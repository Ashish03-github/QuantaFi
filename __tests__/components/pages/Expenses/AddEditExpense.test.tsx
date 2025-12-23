import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { AddEditExpense } from '../../../../source/components/pages/Expenses';
import { AddEditExpenseProps } from '../../../../source/components/pages/Expenses/AddEditExpense';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

const mockSetCurrentExpenseItem = jest.fn();
const mockHandleSaveExpense = jest.fn();

const defaultProps:AddEditExpenseProps = {
    disabled: false,
    currentExpenseItem: { _id: '', category: '', expense: '' },
    setCurrentExpenseItem: mockSetCurrentExpenseItem,
    activeCategories: [
      { label: 'Food', value: 'food' },
      { label: 'Travel', value: 'travel' },
    ],
    handleSaveExpense: mockHandleSaveExpense,
};

const wrapper = (children:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            {children}
        </Provider>
    );
};

describe('AddEditExpense', ()=>{

    // check all components rendering properly
    it('should render all main components', ()=>{
        const { getByTestId } = wrapper(<AddEditExpense {...defaultProps} />);

        expect(getByTestId('add-edit-expense')).toBeTruthy();

        expect(getByTestId('amount-input')).toBeTruthy();
        const incBtn = getByTestId('inc-btn');
        expect(incBtn).toBeTruthy();

        const decBtn = getByTestId('dec-btn');
        expect(decBtn).toBeTruthy();

        expect(getByTestId('expense-category-dropdown')).toBeTruthy();
        expect(getByTestId('save-btn')).toBeTruthy();
    });

    it('should call setCurrentExpenseItem on amount change', ()=>{
        const { getByTestId } = wrapper(<AddEditExpense {...defaultProps} />);

        const inputField = getByTestId('amount-input');
        fireEvent.changeText(inputField,'123');
        expect(mockSetCurrentExpenseItem).toHaveBeenCalled();
    });

    it('should call setCurrentExpenseItem on dropdown change', ()=>{
        const { getByTestId } = wrapper(<AddEditExpense {...defaultProps} />);

        const dropdown = getByTestId('expense-category-dropdown');
        fireEvent(dropdown, 'onChange', { label:'Travel', value:'travel' });
        expect(mockSetCurrentExpenseItem).toHaveBeenCalled();
    });

    it('should call handleSaveExpense on button press', ()=>{
        const { getByTestId } = wrapper(<AddEditExpense {...defaultProps} />);

        const button = getByTestId('save-btn');
        fireEvent.press(button);
        expect(mockHandleSaveExpense).toHaveBeenCalled();
    });
});
